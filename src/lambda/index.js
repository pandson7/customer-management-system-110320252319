const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, GetCommand, PutCommand, UpdateCommand, DeleteCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME;

const headers = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Amz-Date, Authorization, X-Api-Key',
};

const validateCustomer = (customer) => {
  const errors = [];
  if (!customer.name || customer.name.trim() === '') {
    errors.push('Name is required');
  }
  if (!customer.email || customer.email.trim() === '') {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    errors.push('Invalid email format');
  }
  if (!customer.phone || customer.phone.trim() === '') {
    errors.push('Phone is required');
  }
  if (!customer.address || customer.address.trim() === '') {
    errors.push('Address is required');
  }
  return errors;
};

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event, null, 2));

  try {
    const { httpMethod, pathParameters, body } = event;
    const customerId = pathParameters?.id;

    switch (httpMethod) {
      case 'GET':
        if (customerId) {
          // Get single customer
          const getResult = await docClient.send(new GetCommand({
            TableName: TABLE_NAME,
            Key: { customerId }
          }));
          
          if (!getResult.Item) {
            return {
              statusCode: 404,
              headers,
              body: JSON.stringify({ error: 'Customer not found' })
            };
          }
          
          return {
            statusCode: 200,
            headers,
            body: JSON.stringify(getResult.Item)
          };
        } else {
          // Get all customers
          const scanResult = await docClient.send(new ScanCommand({
            TableName: TABLE_NAME
          }));
          
          return {
            statusCode: 200,
            headers,
            body: JSON.stringify(scanResult.Items || [])
          };
        }

      case 'POST':
        // Create customer
        const newCustomer = JSON.parse(body);
        const validationErrors = validateCustomer(newCustomer);
        
        if (validationErrors.length > 0) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ errors: validationErrors })
          };
        }

        const customerToCreate = {
          customerId: uuidv4(),
          name: newCustomer.name.trim(),
          email: newCustomer.email.trim(),
          phone: newCustomer.phone.trim(),
          address: newCustomer.address.trim(),
          registrationDate: new Date().toISOString()
        };

        await docClient.send(new PutCommand({
          TableName: TABLE_NAME,
          Item: customerToCreate
        }));

        return {
          statusCode: 201,
          headers,
          body: JSON.stringify(customerToCreate)
        };

      case 'PUT':
        // Update customer
        const updatedCustomer = JSON.parse(body);
        const updateValidationErrors = validateCustomer(updatedCustomer);
        
        if (updateValidationErrors.length > 0) {
          return {
            statusCode: 400,
            headers,
            body: JSON.stringify({ errors: updateValidationErrors })
          };
        }

        // Check if customer exists
        const existingCustomer = await docClient.send(new GetCommand({
          TableName: TABLE_NAME,
          Key: { customerId }
        }));

        if (!existingCustomer.Item) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Customer not found' })
          };
        }

        const customerToUpdate = {
          ...existingCustomer.Item,
          name: updatedCustomer.name.trim(),
          email: updatedCustomer.email.trim(),
          phone: updatedCustomer.phone.trim(),
          address: updatedCustomer.address.trim()
        };

        await docClient.send(new PutCommand({
          TableName: TABLE_NAME,
          Item: customerToUpdate
        }));

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify(customerToUpdate)
        };

      case 'DELETE':
        // Delete customer
        const customerToDelete = await docClient.send(new GetCommand({
          TableName: TABLE_NAME,
          Key: { customerId }
        }));

        if (!customerToDelete.Item) {
          return {
            statusCode: 404,
            headers,
            body: JSON.stringify({ error: 'Customer not found' })
          };
        }

        await docClient.send(new DeleteCommand({
          TableName: TABLE_NAME,
          Key: { customerId }
        }));

        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ message: 'Customer deleted successfully' })
        };

      default:
        return {
          statusCode: 405,
          headers,
          body: JSON.stringify({ error: 'Method not allowed' })
        };
    }
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
