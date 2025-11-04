# Customer Management System - AWS Cost Analysis

## Executive Summary

This cost analysis provides detailed pricing estimates for a serverless customer management system built on AWS. The system uses AWS Lambda, Amazon DynamoDB, and Amazon API Gateway to provide a scalable, pay-as-you-go solution for customer data management.

## Architecture Overview

- **Frontend**: React.js application (hosted locally for development)
- **Backend**: AWS Lambda functions (Node.js 18.x runtime)
- **Database**: Amazon DynamoDB (on-demand billing)
- **API**: Amazon API Gateway (REST API)
- **Region**: US East (N. Virginia)

## Pricing Model: ON DEMAND

All services use pay-as-you-go pricing without reserved capacity or savings plans.

## Cost Analysis by Service

### 1. AWS Lambda

**Configuration:**
- Runtime: Node.js 18.x
- Memory: 256 MB (0.25 GB)
- Timeout: 30 seconds
- Average execution time: 1 second

**Pricing:**
- Requests: $0.0000002 per request
- Compute: $0.0000166667 per GB-second

**Usage Scenarios:**

| Scenario | Monthly Requests | GB-Seconds | Request Cost | Compute Cost | Total Cost | Free Tier Impact |
|----------|------------------|------------|--------------|--------------|------------|------------------|
| Low      | 1,000           | 250        | $0.0002      | $0.0042      | $0.0044    | $0.00 (Free)     |
| Medium   | 5,000           | 1,250      | $0.001       | $0.021       | $0.022     | $0.00 (Free)     |
| High     | 25,000          | 6,250      | $0.005       | $0.104       | $0.109     | $0.00 (Free)     |

**Free Tier:** First 12 months include 1M requests and 400,000 GB-seconds per month.

### 2. Amazon DynamoDB

**Configuration:**
- Billing mode: On-demand
- Table: Customers
- Average item size: 1 KB
- Encryption: Server-side encryption enabled

**Pricing:**
- Read Request Units: $0.125 per million
- Write Request Units: $0.625 per million
- Storage: $0.25 per GB-month (after first 25 GB free)

**Usage Scenarios:**

| Scenario | Read Requests | Write Requests | Storage (GB) | Read Cost | Write Cost | Storage Cost | Total Cost | Free Tier Impact |
|----------|---------------|----------------|--------------|-----------|------------|--------------|------------|------------------|
| Low      | 500           | 200            | 0.1          | $0.00006  | $0.00013   | $0.00        | $0.00019   | $0.00 (Free)     |
| Medium   | 2,500         | 1,000          | 0.5          | $0.00031  | $0.00063   | $0.00        | $0.00094   | $0.00 (Free)     |
| High     | 12,500        | 5,000          | 2.5          | $0.00156  | $0.00313   | $0.00        | $0.00469   | $0.00 (Free)     |

**Free Tier:** First 12 months include 25 GB storage, 2.5M read requests, and 1M write requests per month.

### 3. Amazon API Gateway

**Configuration:**
- Type: REST API
- CORS enabled
- No caching
- No authentication (prototype)

**Pricing:**
- $3.50 per million requests (first 333M)
- $2.80 per million requests (next 667M)

**Usage Scenarios:**

| Scenario | Monthly Requests | Cost Calculation | Total Cost |
|----------|------------------|------------------|------------|
| Low      | 1,000           | $3.50/1M × 0.001M | $0.0035    |
| Medium   | 5,000           | $3.50/1M × 0.005M | $0.0175    |
| High     | 25,000          | $3.50/1M × 0.025M | $0.0875    |

**Note:** API Gateway has no free tier.

## Total Monthly Cost Summary

| Usage Scenario | Lambda | DynamoDB | API Gateway | **Total Cost** |
|----------------|--------|----------|-------------|----------------|
| **Low**        | $0.00  | $0.00    | $0.0035     | **$0.0035**    |
| **Medium**     | $0.00  | $0.00    | $0.0175     | **$0.0175**    |
| **High**       | $0.00  | $0.00    | $0.0875     | **$0.0875**    |

## Annual Cost Projections

### Year 1 (With Free Tier)
- **Low Usage**: $0.0035 × 12 = **$0.042**
- **Medium Usage**: $0.0175 × 12 = **$0.21**
- **High Usage**: $0.0875 × 12 = **$1.05**

### Year 2+ (Without Free Tier)
Assuming medium usage scenario (5,000 requests/month):

| Service | Monthly Cost | Annual Cost |
|---------|--------------|-------------|
| Lambda | $0.022 | $0.26 |
| DynamoDB | $0.00094 | $0.011 |
| API Gateway | $0.0175 | $0.21 |
| **Total** | **$0.04** | **$0.48** |

## Cost Optimization Recommendations

### Immediate Actions
1. **Start with on-demand billing** for DynamoDB to handle variable workloads
2. **Monitor Lambda performance** and adjust memory allocation based on actual usage
3. **Implement proper error handling** to avoid unnecessary API Gateway charges
4. **Maximize free tier usage** during development and testing phases

### Medium-term Optimizations
1. **Consider provisioned capacity** for DynamoDB if usage becomes predictable and consistent
2. **Implement API Gateway caching** for frequently accessed customer data
3. **Optimize Lambda function code** to reduce execution time and memory usage
4. **Use DynamoDB batch operations** to reduce the number of individual requests

### Monitoring and Alerting
1. **Set up CloudWatch alarms** for cost monitoring with thresholds at $1, $5, and $10
2. **Track API Gateway request patterns** to identify optimization opportunities
3. **Monitor DynamoDB read/write capacity utilization** for potential cost savings
4. **Review Lambda function duration and memory usage** monthly

## Assumptions

- **Region**: US East (N. Virginia) for all services
- **Lambda memory**: 256 MB allocation with 1-second average execution time
- **Customer record size**: Average 1 KB per customer record
- **API patterns**: Standard CRUD operations with no complex queries
- **No caching**: Initial implementation without API Gateway or application-level caching
- **Development phase**: Assumes new AWS account eligible for free tier benefits

## Exclusions

This analysis does not include:
- Data transfer costs between AWS regions
- CloudWatch logging and monitoring costs
- Development and maintenance costs
- SSL certificate costs for custom domains
- Custom domain name registration costs
- Advanced backup and disaster recovery beyond basic PITR
- Third-party integrations or external API costs
- Load testing or performance testing costs

## Risk Factors

1. **Usage spikes**: Unexpected traffic increases could lead to higher costs
2. **Data growth**: Large customer datasets may exceed free tier storage limits
3. **API abuse**: Lack of authentication could lead to excessive API calls
4. **Lambda cold starts**: May require memory optimization for performance

## Conclusion

The Customer Management System is extremely cost-effective, especially during the first year with AWS free tier benefits. Even without free tier benefits, the system costs less than $0.50 per month for typical usage patterns, making it an excellent choice for small to medium-sized applications.

The serverless architecture provides automatic scaling and pay-per-use pricing, ensuring costs remain proportional to actual usage. Regular monitoring and optimization can further reduce costs as the system matures.

---

*Report generated on: November 3, 2025*  
*Pricing data source: AWS Pricing API*  
*All prices in USD and subject to change*
