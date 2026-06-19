import * as cdk from "aws-cdk-lib";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as lambda_nodejs from "aws-cdk-lib/aws-lambda-nodejs";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import * as iam from "aws-cdk-lib/aws-iam";
import * as logs from "aws-cdk-lib/aws-logs";
import * as cognito from "aws-cdk-lib/aws-cognito";
import * as s3 from "aws-cdk-lib/aws-s3";
import * as secretsmanager from "aws-cdk-lib/aws-secretsmanager";
import { Construct } from "constructs";
import * as path from "path";

export interface ApiStackProps extends cdk.NestedStackProps {
  vpc: ec2.Vpc;
  lambdaSecurityGroup: ec2.SecurityGroup;
  dbSecret: secretsmanager.ISecret;
  dbEndpoint: string;
  userPool: cognito.UserPool;
  mediaBucket: s3.Bucket;
  cdnUrl: string;
}

export class ApiStack extends cdk.NestedStack {
  public readonly api: apigateway.RestApi;

  constructor(scope: Construct, id: string, props: ApiStackProps) {
    super(scope, id, props);

    const {
      vpc,
      lambdaSecurityGroup,
      dbSecret,
      dbEndpoint,
      userPool,
      mediaBucket,
      cdnUrl,
    } = props;

    // Shared Lambda environment variables
    const sharedEnv: Record<string, string> = {
      DB_HOST: dbEndpoint,
      DB_PORT: "5432",
      DB_NAME: "car_market",
      DB_SECRET_ARN: dbSecret.secretArn,
      USER_POOL_ID: userPool.userPoolId,
      CDN_URL: cdnUrl,
      MEDIA_BUCKET: mediaBucket.bucketName,
      NODE_ENV: "production",
    };

    // Shared Lambda config
    const sharedLambdaProps: Partial<lambda_nodejs.NodejsFunctionProps> = {
      runtime: lambda.Runtime.NODEJS_22_X,
      timeout: cdk.Duration.seconds(30),
      memorySize: 256,
      vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS },
      securityGroups: [lambdaSecurityGroup],
      environment: sharedEnv,
      bundling: {
        minify: true,
        sourceMap: false,
        target: "node22",
        externalModules: [],
      },
      logRetention: logs.RetentionDays.ONE_MONTH,
    };

    const lambdaDir = path.join(__dirname, "../../lambdas");

    // ── Cars Lambdas ──────────────────────────────────────
    const getCarsLambda = new lambda_nodejs.NodejsFunction(this, "GetCars", {
      ...sharedLambdaProps,
      entry: path.join(lambdaDir, "cars/get-all.ts"),
      functionName: "autobizmarket-get-cars",
      description: "Get paginated car listings with filters",
    });

    const getCarByIdLambda = new lambda_nodejs.NodejsFunction(this, "GetCarById", {
      ...sharedLambdaProps,
      entry: path.join(lambdaDir, "cars/get-by-id.ts"),
      functionName: "autobizmarket-get-car",
      description: "Get single car by ID or slug",
    });

    const createCarLambda = new lambda_nodejs.NodejsFunction(this, "CreateCar", {
      ...sharedLambdaProps,
      entry: path.join(lambdaDir, "cars/create.ts"),
      functionName: "autobizmarket-create-car",
      description: "Create new car listing",
    });

    const updateCarLambda = new lambda_nodejs.NodejsFunction(this, "UpdateCar", {
      ...sharedLambdaProps,
      entry: path.join(lambdaDir, "cars/update.ts"),
      functionName: "autobizmarket-update-car",
      description: "Update existing car listing",
    });

    const deleteCarLambda = new lambda_nodejs.NodejsFunction(this, "DeleteCar", {
      ...sharedLambdaProps,
      entry: path.join(lambdaDir, "cars/delete.ts"),
      functionName: "autobizmarket-delete-car",
      description: "Delete car listing",
    });

    // ── Users Lambdas ─────────────────────────────────────
    const getUserProfileLambda = new lambda_nodejs.NodejsFunction(this, "GetUserProfile", {
      ...sharedLambdaProps,
      entry: path.join(lambdaDir, "users/get-profile.ts"),
      functionName: "autobizmarket-get-user",
      description: "Get user profile",
    });

    const updateUserProfileLambda = new lambda_nodejs.NodejsFunction(this, "UpdateUserProfile", {
      ...sharedLambdaProps,
      entry: path.join(lambdaDir, "users/update-profile.ts"),
      functionName: "autobizmarket-update-user",
      description: "Update user profile",
    });

    // ── Media Lambda ──────────────────────────────────────
    const presignedUrlLambda = new lambda_nodejs.NodejsFunction(this, "PresignedUrl", {
      ...sharedLambdaProps,
      entry: path.join(lambdaDir, "media/presigned-url.ts"),
      functionName: "autobizmarket-presigned-url",
      description: "Generate S3 presigned upload URL",
      timeout: cdk.Duration.seconds(10),
      memorySize: 128,
    });

    // ── Permissions ───────────────────────────────────────
    dbSecret.grantRead(getCarsLambda);
    dbSecret.grantRead(getCarByIdLambda);
    dbSecret.grantRead(createCarLambda);
    dbSecret.grantRead(updateCarLambda);
    dbSecret.grantRead(deleteCarLambda);
    dbSecret.grantRead(getUserProfileLambda);
    dbSecret.grantRead(updateUserProfileLambda);

    mediaBucket.grantPut(presignedUrlLambda);
    mediaBucket.grantPut(createCarLambda);
    mediaBucket.grantDelete(deleteCarLambda);

    // Presigned URL lambda needs S3 PutObject specifically
    presignedUrlLambda.addToRolePolicy(
      new iam.PolicyStatement({
        actions: ["s3:PutObject", "s3:GetObject"],
        resources: [`${mediaBucket.bucketArn}/*`],
      })
    );

    // ── API Gateway ───────────────────────────────────────
    const logGroup = new logs.LogGroup(this, "ApiLogs", {
      logGroupName: "/autobizmarket/api-gateway",
      retention: logs.RetentionDays.ONE_MONTH,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    this.api = new apigateway.RestApi(this, "Api", {
      restApiName: "autobizmarket-api",
      description: "AutoBazar.az REST API",
      deployOptions: {
        stageName: "v1",
        loggingLevel: apigateway.MethodLoggingLevel.INFO,
        dataTraceEnabled: false,
        accessLogDestination: new apigateway.LogGroupLogDestination(logGroup),
        tracingEnabled: true,
        throttlingRateLimit: 1000,
        throttlingBurstLimit: 500,
      },
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: [
          "Content-Type",
          "Authorization",
          "X-Amz-Date",
          "X-Api-Key",
        ],
      },
    });

    // Cognito Authorizer for protected routes
    const authorizer = new apigateway.CognitoUserPoolsAuthorizer(this, "Authorizer", {
      cognitoUserPools: [userPool],
      authorizerName: "CognitoAuthorizer",
      identitySource: "method.request.header.Authorization",
    });

    const authOptions: apigateway.MethodOptions = {
      authorizer,
      authorizationType: apigateway.AuthorizationType.COGNITO,
    };

    // ── /cars routes ──────────────────────────────────────
    const carsResource = this.api.root.addResource("cars");

    // GET /cars — public
    carsResource.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getCarsLambda)
    );

    // POST /cars — protected
    carsResource.addMethod(
      "POST",
      new apigateway.LambdaIntegration(createCarLambda),
      authOptions
    );

    // /cars/{id}
    const carResource = carsResource.addResource("{id}");

    // GET /cars/{id} — public
    carResource.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getCarByIdLambda)
    );

    // PUT /cars/{id} — protected
    carResource.addMethod(
      "PUT",
      new apigateway.LambdaIntegration(updateCarLambda),
      authOptions
    );

    // DELETE /cars/{id} — protected
    carResource.addMethod(
      "DELETE",
      new apigateway.LambdaIntegration(deleteCarLambda),
      authOptions
    );

    // ── /users routes ─────────────────────────────────────
    const usersResource = this.api.root.addResource("users");
    const meResource = usersResource.addResource("me");

    // GET /users/me — protected
    meResource.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getUserProfileLambda),
      authOptions
    );

    // PUT /users/me — protected
    meResource.addMethod(
      "PUT",
      new apigateway.LambdaIntegration(updateUserProfileLambda),
      authOptions
    );

    // ── /upload routes ────────────────────────────────────
    const uploadResource = this.api.root.addResource("upload");

    // POST /upload/presign — protected
    const presignResource = uploadResource.addResource("presign");
    presignResource.addMethod(
      "POST",
      new apigateway.LambdaIntegration(presignedUrlLambda),
      authOptions
    );

    // Outputs
    new cdk.CfnOutput(this, "ApiUrl", {
      value: this.api.url,
      exportName: "AutoBazarApiUrl",
    });
  }
}
