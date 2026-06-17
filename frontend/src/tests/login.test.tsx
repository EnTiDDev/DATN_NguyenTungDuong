import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { store } from '../store';
import LoginPage from '../pages/LoginPage';

describe('LoginPage', () => {
  it('hiển thị form đăng nhập', () => {
    render(<Provider store={store}><ConfigProvider><BrowserRouter><LoginPage /></BrowserRouter></ConfigProvider></Provider>);
    expect(screen.getByText('Đăng nhập')).toBeTruthy();
  });
});
