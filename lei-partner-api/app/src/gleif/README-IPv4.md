# IPv4 Forcing Implementation

## Overview

This implementation forces all outgoing HTTP connections to use IPv4 instead of IPv6 for the `getDirectLeiRecord` API endpoint. This can help resolve connectivity issues in environments where IPv6 is not properly configured or causes problems.

## Implementation Details

### 1. Global DNS Configuration
- Set in `main.ts`: `dns.setDefaultResultOrder?.("ipv4first")`
- Forces Node.js to prefer IPv4 addresses when resolving hostnames

### 2. HTTP Agent Configuration
- Custom `https.Agent` with `family: 4` to force IPv4
- Connection pooling and keep-alive enabled
- Optimized for performance with proper socket management

### 3. Axios Instance
- Dedicated axios instance for IPv4-forced requests
- Uses the custom IPv4 agent
- Proper timeout and header configuration

## API Endpoints

### Direct LEI Record (IPv4 Forced)
```
GET /v1/gleif/direct/{lei}
```
- **Example**: `GET /v1/gleif/direct/98450073703F59B5E047`
- **Description**: Get LEI record directly from GLEIF API using IPv4
- **Features**: 
  - Forces IPv4 connection
  - No caching or fallback
  - Real-time data from GLEIF API

### IPv4 Connectivity Test
```
GET /v1/gleif/ipv4-test
```
- **Description**: Test IPv4 connectivity to GLEIF API
- **Returns**: IPv4/IPv6 resolution status and connectivity details

## Configuration

### Environment Variables
- `NODE_ENV=development`: Enables IPv4 connectivity testing in logs

### HTTP Agent Settings
```typescript
{
  family: 4,           // Force IPv4
  keepAlive: true,     // Enable connection pooling
  timeout: 30000,      // 30 second timeout
  maxSockets: 50,      // Maximum concurrent connections
  maxFreeSockets: 10,  // Maximum idle connections
  scheduling: 'fifo'   // First-in-first-out scheduling
}
```

## Usage Examples

### Test IPv4 Connectivity
```bash
curl -X GET "https://your-api-domain.com/v1/gleif/ipv4-test"
```

### Get LEI Record with IPv4
```bash
curl -X GET "https://your-api-domain.com/v1/gleif/direct/98450073703F59B5E047"
```

## Response Format

### IPv4 Test Response
```json
{
  "status": "success",
  "timestamp": "2025-09-22T20:30:00.000Z",
  "hostname": "api.gleif.org",
  "ipv4": "104.21.0.0",
  "ipv6": "2606:4700::6815:0",
  "error": null,
  "message": "IPv4 connectivity available",
  "details": {
    "dnsResolution": {
      "ipv4": "104.21.0.0",
      "ipv6": "2606:4700::6815:0"
    },
    "globalDnsOrder": "ipv4first",
    "nodeVersion": "v18.17.0"
  }
}
```

## Troubleshooting

### Common Issues

1. **IPv4 Resolution Fails**
   - Check if the hostname has IPv4 addresses
   - Verify network configuration
   - Check firewall settings

2. **Connection Timeouts**
   - Verify GLEIF API is accessible
   - Check network connectivity
   - Review timeout settings

3. **DNS Resolution Issues**
   - Ensure DNS servers are properly configured
   - Check if IPv4 DNS records exist
   - Verify hostname spelling

### Debug Logging

Enable debug logging to see IPv4 resolution details:
```typescript
// In development mode, IPv4 connectivity is tested and logged
if (process.env.NODE_ENV === 'development') {
  const connectivity = await this.testIPv4Connectivity('api.gleif.org');
  this.logger.debug(`IPv4 connectivity test: ${JSON.stringify(connectivity)}`);
}
```

## Benefits

1. **Improved Connectivity**: Resolves IPv6-related connection issues
2. **Better Performance**: Optimized connection pooling
3. **Reliability**: Fallback mechanisms for DNS resolution
4. **Debugging**: Comprehensive logging and testing endpoints
5. **Compatibility**: Works in environments with limited IPv6 support

## Technical Notes

- The implementation uses Node.js built-in `https.Agent` with `family: 4`
- DNS resolution is handled by Node.js `dns.lookup()` with IPv4 preference
- Connection pooling is enabled for better performance
- Timeout and error handling are properly configured
- The solution is compatible with all Node.js versions that support the `family` option
