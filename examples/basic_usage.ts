/**
 * Basic usage example for Nexacon TypeScript/JavaScript SDK
 */

import { NexaconClient } from '../src';

async function main() {
  // Initialize client
  const client = new NexaconClient({
    apiKey: 'your_api_key',
    secretKey: 'your_secret_key',
    baseUrl: 'https://nxservice.quantumvision-tech.com/api/v1.0'
  });

  try {
    // Authenticate user
    console.log('Logging in...');
    const token = await client.auth.login({
      username: 'user@example.com',
      password: 'your_password'
    });
    console.log(`Logged in successfully. Token: ${token.substring(0, 20)}...`);

    // Send a message
    console.log('\nSending message...');
    const messageResult = await client.messaging.send({
      to: '+255788811191',
      message: 'Hello from Nexacon SDK!'
    });
    console.log(`Message sent:`, messageResult);

    // Get contacts
    console.log('\nFetching contacts...');
    const contacts = await client.messaging.getContacts();
    console.log(`Contacts: ${contacts.length} contacts found`);

    // Initiate a video call
    console.log('\nInitiating call...');
    const call = await client.calls.initiateCall({
      to: '+255788811191',
      callType: 'video',
      room: 'my-test-room'
    });
    console.log(`Call initiated:`, call);

    // Register device for push notifications
    console.log('\nRegistering device...');
    const device = await client.devices.register({
      fcmToken: 'your_fcm_token',
      platform: 'android',
      deviceName: 'Samsung Galaxy'
    });
    console.log(`Device registered:`, device);

    // Logout
    console.log('\nLogging out...');
    await client.auth.logout();
    console.log('Logged out successfully');

  } catch (error: any) {
    console.error('Error:', error.message);
  } finally {
    client.close();
  }
}

main().catch(console.error);
