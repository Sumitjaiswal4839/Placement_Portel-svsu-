import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 }, // simulate ramp-up of traffic from 1 to 20 users over 30 seconds.
    { duration: '1m', target: 20 }, // stay at 20 users for 1 minute
    { duration: '10s', target: 0 }, // ramp-down to 0 users
  ],
};

const BASE_URL = 'http://localhost:5000';

export default function () {
  // We can only test non-auth routes easily without setting up mock tokens in K6
  // Or we can mock the token for performance testing if needed.
  
  // Example 1: Testing the error logging endpoint (unauthenticated)
  const payload = JSON.stringify({
    error: 'Load Test Error',
    timestamp: new Date().toISOString()
  });

  const params = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const res = http.post(`${BASE_URL}/log_error`, payload, params);
  
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response has status': (r) => JSON.parse(r.body).status === 'Error Logged',
  });

  sleep(1);
}
