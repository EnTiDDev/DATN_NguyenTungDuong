import { z } from 'zod';

const vnPhone = /^0[0-9]{9}$/;
const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export const registerValidator = z.object({
  body: z.object({
    fullName: z.string().min(2, 'Họ tên tối thiểu 2 ký tự'),
    email: z.string().email('Email không hợp lệ'),
    phone: z.string().regex(vnPhone, 'Số điện thoại Việt Nam không hợp lệ'),
    password: z.string().regex(strongPassword, 'Mật khẩu cần tối thiểu 8 ký tự, có chữ hoa, chữ thường và số'),
    confirmPassword: z.string()
  }).refine(data => data.password === data.confirmPassword, { message: 'Xác nhận mật khẩu không trùng', path: ['confirmPassword'] })
});

export const loginValidator = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(1)
  })
});

export const forgotPasswordValidator = z.object({ body: z.object({ email: z.string().email() }) });
export const verifyOtpValidator = z.object({ body: z.object({ email: z.string().email(), otp: z.string().length(6) }) });
export const resetPasswordValidator = z.object({
  body: z.object({ email: z.string().email(), otp: z.string().length(6), password: z.string().regex(strongPassword) })
});
