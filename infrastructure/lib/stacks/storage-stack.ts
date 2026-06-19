import * as cdk from "aws-cdk-lib";
import * as s3 from "aws-cdk-lib/aws-s3";
import * as cloudfront from "aws-cdk-lib/aws-cloudfront";
import * as origins from "aws-cdk-lib/aws-cloudfront-origins";
import * as iam from "aws-cdk-lib/aws-iam";
import { Construct } from "constructs";

export class StorageStack extends cdk.NestedStack {
  public readonly mediaBucket: s3.Bucket;
  public readonly cdnDistribution: cloudfront.Distribution;
  public readonly cdnUrl: string;

  constructor(scope: Construct, id: string, props?: cdk.NestedStackProps) {
    super(scope, id, props);

    // S3 Bucket — private, no public access
    this.mediaBucket = new s3.Bucket(this, "MediaBucket", {
      bucketName: `autobizmarket-media-${this.account}`,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
      encryption: s3.BucketEncryption.S3_MANAGED,
      versioned: false,
      removalPolicy: cdk.RemovalPolicy.RETAIN,
      cors: [
        {
          allowedOrigins: ["*"], // restrict to your domain in production
          allowedMethods: [
            s3.HttpMethods.GET,
            s3.HttpMethods.PUT,
            s3.HttpMethods.POST,
          ],
          allowedHeaders: ["*"],
          maxAge: 3000,
        },
      ],
      lifecycleRules: [
        {
          // Clean up incomplete multipart uploads after 7 days
          abortIncompleteMultipartUploadAfter: cdk.Duration.days(7),
          // Move old images to cheaper storage after 90 days
          transitions: [
            {
              storageClass: s3.StorageClass.INFREQUENT_ACCESS,
              transitionAfter: cdk.Duration.days(90),
            },
          ],
        },
      ],
    });

    // CloudFront Origin Access Control
    const oac = new cloudfront.S3OriginAccessControl(this, "MediaOAC", {
      description: "AutoBazar media OAC",
    });

    // CloudFront distribution
    this.cdnDistribution = new cloudfront.Distribution(this, "CdnDistribution", {
      defaultBehavior: {
        origin: origins.S3BucketOrigin.withOriginAccessControl(
          this.mediaBucket,
          { originAccessControl: oac }
        ),
        cachePolicy: cloudfront.CachePolicy.CACHING_OPTIMIZED,
        viewerProtocolPolicy: cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
        allowedMethods: cloudfront.AllowedMethods.ALLOW_GET_HEAD,
        compress: true,
      },
      priceClass: cloudfront.PriceClass.PRICE_CLASS_100, // cheapest (US + Europe)
      comment: "AutoBazar media CDN",
      enableIpv6: true,
    });

    this.cdnUrl = `https://${this.cdnDistribution.distributionDomainName}`;

    // Outputs
    new cdk.CfnOutput(this, "BucketName", {
      value: this.mediaBucket.bucketName,
      exportName: "AutoBazarMediaBucket",
    });

    new cdk.CfnOutput(this, "CdnUrl", {
      value: this.cdnUrl,
      exportName: "AutoBazarCdnUrl",
    });
  }
}
