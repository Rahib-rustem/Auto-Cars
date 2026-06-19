import * as cdk from "aws-cdk-lib";
import * as cloudwatch from "aws-cdk-lib/aws-cloudwatch";
import * as logs from "aws-cdk-lib/aws-logs";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import { Construct } from "constructs";

export interface MonitoringStackProps extends cdk.NestedStackProps {
  api: apigateway.RestApi;
}

export class MonitoringStack extends cdk.NestedStack {
  constructor(scope: Construct, id: string, props: MonitoringStackProps) {
    super(scope, id, props);

    const { api } = props;

    // Lambda error log group for all functions
    new logs.LogGroup(this, "LambdaLogGroup", {
      logGroupName: "/autobizmarket/lambdas",
      retention: logs.RetentionDays.ONE_MONTH,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // API Gateway 5xx error alarm
    const apiErrorAlarm = new cloudwatch.Alarm(this, "Api5xxAlarm", {
      alarmName: "autobizmarket-api-5xx-errors",
      alarmDescription: "API Gateway 5xx error rate exceeded threshold",
      metric: new cloudwatch.Metric({
        namespace: "AWS/ApiGateway",
        metricName: "5XXError",
        dimensionsMap: {
          ApiName: api.restApiName,
          Stage: "v1",
        },
        statistic: "Sum",
        period: cdk.Duration.minutes(5),
      }),
      threshold: 10,
      evaluationPeriods: 2,
      comparisonOperator: cloudwatch.ComparisonOperator.GREATER_THAN_THRESHOLD,
      treatMissingData: cloudwatch.TreatMissingData.NOT_BREACHING,
    });

    // API Gateway latency alarm
    new cloudwatch.Alarm(this, "ApiLatencyAlarm", {
      alarmName: "autobizmarket-api-high-latency",
      alarmDescription: "API Gateway p99 latency too high",
      metric: new cloudwatch.Metric({
        namespace: "AWS/ApiGateway",
        metricName: "IntegrationLatency",
        dimensionsMap: {
          ApiName: api.restApiName,
          Stage: "v1",
        },
        statistic: "p99",
        period: cdk.Duration.minutes(5),
      }),
      threshold: 3000, // 3 seconds
      evaluationPeriods: 3,
      comparisonOperator: cloudwatch.ComparisonOperator.GREATER_THAN_THRESHOLD,
      treatMissingData: cloudwatch.TreatMissingData.NOT_BREACHING,
    });

    // Dashboard
    new cloudwatch.Dashboard(this, "Dashboard", {
      dashboardName: "AutoBazar-Overview",
      widgets: [
        [
          new cloudwatch.GraphWidget({
            title: "API Request Count",
            width: 12,
            left: [
              new cloudwatch.Metric({
                namespace: "AWS/ApiGateway",
                metricName: "Count",
                dimensionsMap: { ApiName: api.restApiName, Stage: "v1" },
                statistic: "Sum",
                period: cdk.Duration.minutes(5),
              }),
            ],
          }),
          new cloudwatch.GraphWidget({
            title: "API Errors (4xx / 5xx)",
            width: 12,
            left: [
              new cloudwatch.Metric({
                namespace: "AWS/ApiGateway",
                metricName: "4XXError",
                dimensionsMap: { ApiName: api.restApiName, Stage: "v1" },
                statistic: "Sum",
                period: cdk.Duration.minutes(5),
              }),
              new cloudwatch.Metric({
                namespace: "AWS/ApiGateway",
                metricName: "5XXError",
                dimensionsMap: { ApiName: api.restApiName, Stage: "v1" },
                statistic: "Sum",
                period: cdk.Duration.minutes(5),
              }),
            ],
          }),
        ],
        [
          new cloudwatch.GraphWidget({
            title: "API Latency (p50 / p99)",
            width: 24,
            left: [
              new cloudwatch.Metric({
                namespace: "AWS/ApiGateway",
                metricName: "IntegrationLatency",
                dimensionsMap: { ApiName: api.restApiName, Stage: "v1" },
                statistic: "p50",
                period: cdk.Duration.minutes(5),
              }),
              new cloudwatch.Metric({
                namespace: "AWS/ApiGateway",
                metricName: "IntegrationLatency",
                dimensionsMap: { ApiName: api.restApiName, Stage: "v1" },
                statistic: "p99",
                period: cdk.Duration.minutes(5),
              }),
            ],
          }),
        ],
      ],
    });
  }
}
