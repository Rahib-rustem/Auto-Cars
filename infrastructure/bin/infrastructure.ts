#!/usr/bin/env node
import "source-map-support/register";
import * as cdk from "aws-cdk-lib";
import { AutoBazarStack } from "../lib/infrastructure-stack";

const app = new cdk.App();

new AutoBazarStack(app, "AutoBazarStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION ?? "eu-central-1",
  },
  tags: {
    Project: "autobizmarket",
    Environment: "production",
  },
});
