const { test, expect } = require('@playwright/test');

test.describe('API Tests', () => {
  test('should get user data successfully', async ({ request }) => {
    const response = await request.get('https://reqres.in/api/users/2');

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.data).toHaveProperty('id');
    expect(body.data.email).toContain('@');
    expect(body.data.first_name).toBeTruthy();
  });
});