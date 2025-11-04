# Customer Management System Cost Analysis Estimate Report

## Service Overview

Customer Management System is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region deployment
- No caching or optimization applied initially
- Average customer record size of 1KB
- Lambda function with 256MB memory allocation
- 30-second timeout for Lambda functions
- DynamoDB on-demand billing mode
- REST API Gateway without caching

## Limitations and Exclusions

- Data transfer costs between regions
- CloudWatch logging and monitoring costs
- Development and maintenance costs
- SSL certificate costs
- Custom domain name costs
- Backup and disaster recovery costs beyond basic PITR

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| AWS Lambda | Requests | request | $0.0000002 | First 12 months: 1M requests/month and 400,000 GB-seconds/month free |
| AWS Lambda | Compute | GB-second | $0.0000166667 | First 12 months: 1M requests/month and 400,000 GB-seconds/month free |
| Amazon DynamoDB | Read Requests | million read request read requests | $0.125 | First 12 months: 25 GB storage, 2.5M read requests, 1M write requests free |
| Amazon DynamoDB | Write Requests | million write request write requests | $0.625 | First 12 months: 25 GB storage, 2.5M read requests, 1M write requests free |
| Amazon DynamoDB | Storage | GB-month (after first 25 GB free) | $0.25 | First 12 months: 25 GB storage, 2.5M read requests, 1M write requests free |
| Amazon API Gateway | Requests | million requests (first 333M), $2.80 per million (next 667M) | $3.50 | No free tier for API Gateway |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | Processing API requests with 256MB memory allocation | {'low': '$0.0000002 × 1,000 requests + $0.0000166667 × 250 GB-seconds = $0.0002 + $0.0042 = $0.0044 (covered by free tier)', 'medium': '$0.0000002 × 5,000 requests + $0.0000166667 × 1,250 GB-seconds = $0.001 + $0.021 = $0.022 (covered by free tier)', 'high': '$0.0000002 × 25,000 requests + $0.0000166667 × 6,250 GB-seconds = $0.005 + $0.104 = $0.109 (covered by free tier)'} | N/A |
| Amazon DynamoDB | On-demand billing for customer data storage and operations | {'low': 'Reads: $0.125/1M × 0.0005M = $0.0001, Writes: $0.625/1M × 0.0002M = $0.0001, Storage: $0 (free tier) = $0.0002 (covered by free tier)', 'medium': 'Reads: $0.125/1M × 0.0025M = $0.0003, Writes: $0.625/1M × 0.001M = $0.0006, Storage: $0 (free tier) = $0.0009 (covered by free tier)', 'high': 'Reads: $0.125/1M × 0.0125M = $0.0016, Writes: $0.625/1M × 0.005M = $0.0031, Storage: $0 (free tier) = $0.0047 (covered by free tier)'} | N/A |
| Amazon API Gateway | REST API requests for customer management operations | {'low': '$3.50/1M × 0.001M requests = $0.0035', 'medium': '$3.50/1M × 0.005M requests = $0.0175', 'high': '$3.50/1M × 0.025M requests = $0.0875'} | N/A |

### Free Tier

Free tier information by service:
- **AWS Lambda**: First 12 months: 1M requests/month and 400,000 GB-seconds/month free
- **Amazon DynamoDB**: First 12 months: 25 GB storage, 2.5M read requests, 1M write requests free
- **Amazon API Gateway**: No free tier for API Gateway

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | Varies | Varies | Varies |
| Amazon DynamoDB | Varies | Varies | Varies |
| Amazon API Gateway | Varies | Varies | Varies |

### Key Cost Factors

- **AWS Lambda**: Processing API requests with 256MB memory allocation
- **Amazon DynamoDB**: On-demand billing for customer data storage and operations
- **Amazon API Gateway**: REST API requests for customer management operations

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Insufficient data to generate cost projections. See Custom Analysis Data section for available cost information.

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- CloudWatch logging and monitoring costs
- Development and maintenance costs
- SSL certificate costs
- Custom domain name costs
- Backup and disaster recovery costs beyond basic PITR

### Recommendations

#### Immediate Actions

- Start with on-demand billing for DynamoDB to handle variable workloads
- Monitor Lambda function performance and adjust memory allocation as needed
- Implement proper error handling to avoid unnecessary API Gateway charges
- Use DynamoDB's free tier effectively during development and testing



## Cost Optimization Recommendations

### Immediate Actions

- Start with on-demand billing for DynamoDB to handle variable workloads
- Monitor Lambda function performance and adjust memory allocation as needed
- Implement proper error handling to avoid unnecessary API Gateway charges

### Best Practices

- Regularly review costs with AWS Cost Explorer
- Consider reserved capacity for predictable workloads
- Implement automated scaling based on demand

## Conclusion

By following the recommendations in this report, you can optimize your Customer Management System costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
