Installation
============

Requirements
------------

- Node.js >= 14.0.0
- npm, yarn, or pnpm

Install via npm
---------------

.. code-block:: bash

    npm install @nexacon/sdk

Install via yarn
----------------

.. code-block:: bash

    yarn add @nexacon/sdk

Install via pnpm
----------------

.. code-block:: bash

    pnpm add @nexacon/sdk

Platform Support
----------------

The SDK works in:

- **Browsers**: Modern browsers with ES6+ support
- **Node.js**: Version 14.0.0 and higher
- **TypeScript**: Full type definitions included

TypeScript Support
------------------

The SDK includes TypeScript type definitions:

.. code-block:: typescript

    import { NexaconClient } from '@nexacon/sdk';

    const client: NexaconClient = new NexaconClient({
      apiKey: 'your_api_key',
      secretKey: 'your_secret_key',
      baseUrl: 'https://nxservice.quantumvision-tech.com/api/v1.0'
    });
