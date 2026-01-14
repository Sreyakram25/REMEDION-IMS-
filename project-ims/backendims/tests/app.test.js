const request = require('supertest');
const nodemailer = require('nodemailer');

// Mock Nodemailer before importing other modules
jest.mock('nodemailer');

const mockSendMail = jest.fn().mockResolvedValue({ response: 'Email Sent!' });
nodemailer.createTransport.mockReturnValue({ sendMail: mockSendMail });

// Now import server & email service
const app = require('../server');
const { sendRegistrationEmail } = require('../services/emailService');

describe('Authentication & Registration API', () => {
  it('should register a user and send an email', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test User', email: 'test@example.com', role: 'user', password: 'password123' });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('message');
    expect(mockSendMail).toHaveBeenCalled();
  });
});

describe('Email Service', () => {
  it('should send an email successfully', async () => {
    await sendRegistrationEmail('test@example.com', 'Test User');
    expect(mockSendMail).toHaveBeenCalledWith(expect.objectContaining({
      to: 'test@example.com',
      subject: 'Registration Successful',
    }));
  });
});
