import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import RegisterPage from '../pages/RegisterPage';

describe('RegisterPage', () => {
  it('hiển thị nút đăng ký', () => {
    render(<BrowserRouter><RegisterPage /></BrowserRouter>);
    expect(screen.getByText('Đăng ký')).toBeTruthy();
  });
});
