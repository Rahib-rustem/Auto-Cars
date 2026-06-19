import * as cdk from "aws-cdk-lib";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import * as rds from "aws-cdk-lib/aws-rds";
import * as secretsmanager from "aws-cdk-lib/aws-secretsmanager";
import { Construct } from "constructs";

export interface DatabaseStackProps extends cdk.NestedStackProps {
  vpc: ec2.Vpc;
  lambdaSecurityGroup: ec2.SecurityGroup;
}

export class DatabaseStack extends cdk.NestedStack {
  public readonly dbInstance: rds.DatabaseInstance;
  public readonly dbSecret: secretsmanager.ISecret;
  public readonly dbSecurityGroup: ec2.SecurityGroup;

  constructor(scope: Construct, id: string, props: DatabaseStackProps) {
    super(scope, id, props);

    const { vpc, lambdaSecurityGroup } = props;

    // Security group — only Lambda can connect
    this.dbSecurityGroup = new ec2.SecurityGroup(this, "DbSecurityGroup", {
      vpc,
      description: "AutoBazar RDS PostgreSQL security group",
      allowAllOutbound: false,
    });

    this.dbSecurityGroup.addIngressRule(
      lambdaSecurityGroup,
      ec2.Port.tcp(5432),
      "Allow Lambda to connect to PostgreSQL"
    );

    // RDS PostgreSQL instance
    this.dbInstance = new rds.DatabaseInstance(this, "Database", {
      engine: rds.DatabaseInstanceEngine.postgres({
        version: rds.PostgresEngineVersion.VER_16,
      }),
      instanceType: ec2.InstanceType.of(
        ec2.InstanceClass.T3,
        ec2.InstanceSize.MICRO
      ),
      vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PRIVATE_ISOLATED },
      securityGroups: [this.dbSecurityGroup],
      databaseName: "car_market",
      credentials: rds.Credentials.fromGeneratedSecret("postgres", {
        secretName: "autobizmarket/db-credentials",
      }),
      backupRetention: cdk.Duration.days(7),
      deletionProtection: false, // set to true in production
      removalPolicy: cdk.RemovalPolicy.SNAPSHOT,
      storageEncrypted: true,
      multiAz: false, // set to true in production for HA
      allocatedStorage: 20,
      maxAllocatedStorage: 100,
      enablePerformanceInsights: true,
      cloudwatchLogsExports: ["postgresql"],
    });

    this.dbSecret = this.dbInstance.secret!;

    // Outputs
    new cdk.CfnOutput(this, "DbEndpoint", {
      value: this.dbInstance.dbInstanceEndpointAddress,
      exportName: "AutoBazarDbEndpoint",
    });

    new cdk.CfnOutput(this, "DbSecretArn", {
      value: this.dbSecret.secretArn,
      exportName: "AutoBazarDbSecretArn",
    });
  }
}
