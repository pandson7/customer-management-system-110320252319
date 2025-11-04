# Customer Management System

A comprehensive customer management system built with AWS CDK, featuring a serverless architecture with Lambda functions, DynamoDB, API Gateway, and a React-based customer portal.

## Architecture Overview

This system provides a complete customer management solution with the following components:

- **Backend API**: AWS Lambda functions with API Gateway for RESTful endpoints
- **Database**: DynamoDB for scalable customer data storage
- **Frontend**: React-based customer portal for user interactions
- **Infrastructure**: AWS CDK for infrastructure as code

## Features

- Customer CRUD operations (Create, Read, Update, Delete)
- Scalable serverless architecture
- RESTful API endpoints
- Modern React frontend
- Infrastructure as Code with AWS CDK
- Comprehensive cost analysis and pricing documentation

## Project Structure

```
├── bin/                    # CDK app entry point
├── lib/                    # CDK stack definitions
├── src/lambda/            # Lambda function source code
├── customer-portal/       # React frontend application
├── specs/                 # Technical specifications and requirements
├── pricing/              # Cost analysis and pricing documentation
├── generated-diagrams/   # Architecture diagrams
├── tests/                # Test files
└── cdk.out/              # CDK synthesized CloudFormation templates
```

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- AWS CLI configured with appropriate credentials
- AWS CDK CLI installed (`npm install -g aws-cdk`)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd customer-management-system-110320252319
```

2. Install dependencies:
```bash
npm install
```

3. Deploy the infrastructure:
```bash
cdk deploy
```

4. Set up the customer portal:
```bash
cd customer-portal
npm install
npm start
```

## API Endpoints

The system provides the following REST API endpoints:

- `GET /customers` - List all customers
- `GET /customers/{id}` - Get a specific customer
- `POST /customers` - Create a new customer
- `PUT /customers/{id}` - Update an existing customer
- `DELETE /customers/{id}` - Delete a customer

## Documentation

- [Requirements](specs/requirements.md) - Detailed system requirements
- [Technical Design](specs/design.md) - Architecture and design decisions
- [Tasks](specs/tasks.md) - Implementation tasks and milestones
- [Cost Analysis](pricing/cost_analysis_report.md) - Pricing and cost breakdown
- [JIRA Stories](jira-stories-summary.md) - Development stories and tasks

## Architecture Diagram

![Architecture Diagram](generated-diagrams/customer-management-architecture.png)

## Cost Estimation

The system is designed to be cost-effective with a serverless architecture. Detailed cost analysis is available in the [pricing documentation](pricing/).

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For questions or support, please refer to the documentation in the `specs/` directory or create an issue in the repository.
