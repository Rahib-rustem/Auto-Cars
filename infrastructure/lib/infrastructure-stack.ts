import * as cdk from "aws-cdk-lib";
import * as ec2 from "aws-cdk-lib/aws-ec2";
import { Construct } from "constructs";
import { DatabaseStack } from "./stacks/database-stack";
import { StorageStack } from "./stacks/storage-stack";
import { AuthStack } from "./stacks/auth-stack";
import { ApiStack } from "./stacks/api-stack";
import { MonitoringStack } from "./stacks/monitoring-stack";

export class AutoBazarStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ── VPC  ────────────────────────────────────────────────
    // 2 AZs, public subnets for NAT, private for Lambda/RDS
    const vpc = new ec2.Vpc(this, "Vpc", {
      vpcName: "autobizmarket-vpc",
      maxAzs: 2,
      natGateways: 1, // 1 NAT gateway saves cost (use 2 for HA)
      subnetConfiguration: [
        {
          cidrMask: 24,
          name: "Public",
          subnetType: ec2.SubnetType.PUBLIC,
        },
        {
          cidrMask: 24,
          name: "Private",
          subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS,
        },
        {
          cidrMask: 28,
          name: "Isolated",
          subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
        },
      ],
    });

    // Lambda security group — egress to RDS and internet (for Cognito)
    const lambdaSg = new ec2.SecurityGroup(this, "LambdaSg", {
      vpc,
      description: "AutoBazar Lambda functions",
      allowAllOutbound: true,
    });

    // ── Nested Stacks ──────────────────────────────────────
    const storage = new StorageStack(this, "Storage");

    const auth = new AuthStack(this, "Auth");

    const database = new DatabaseStack(this, "Database", {
      vpc,
      lambdaSecurityGroup: lambdaSg,
    });

    const api = new ApiStack(this, "Api", {
      vpc,
      lambdaSecurityGroup: lambdaSg,
      dbSecret: database.dbSecret,
      dbEndpoint: database.dbInstance.dbInstanceEndpointAddress,
      userPool: auth.userPool,
      mediaBucket: storage.mediaBucket,
      cdnUrl: storage.cdnUrl,
    });

    new MonitoringStack(this, "Monitoring", {
      api: api.api,
    });

    // ── Top-level outputs ──────────────────────────────────
    new cdk.CfnOutput(this, "Region", {
      value: this.region,
    });
  }
}
