Devices
=======

.. js:class:: Devices

    Device registration service for push notifications.

Methods
-------

.. js:method:: Devices.register(device)

    Register a device for push notifications.

    :param device: Device information
    :type device: Object
    :param device.fcmToken: FCM token for the device
    :type device.fcmToken: string
    :param device.platform: Platform ('android', 'ios', or 'web')
    :type device.platform: string
    :param device.deviceId: Unique device identifier (optional)
    :type device.deviceId: string
    :returns: Registration response
    :rtype: Promise<Object>

.. js:method:: Devices.unregister(deviceId)

    Unregister a device from push notifications.

    :param deviceId: Device identifier
    :type deviceId: string
    :returns: Unregistration response
    :rtype: Promise<Object>

Example
-------

.. code-block:: typescript

    // Register a device
    await client.devices.register({
      fcmToken: 'device_fcm_token',
      platform: 'android',
      deviceId: 'unique_device_id'
    });

    // Unregister a device
    await client.devices.unregister('unique_device_id');
