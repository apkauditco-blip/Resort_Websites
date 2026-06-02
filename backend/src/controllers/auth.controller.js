const authService = require('../services/auth.service');
const catchAsync = require('../utils/catchAsync');

class AuthController {
  register = catchAsync(async (req, res) => {
    const user = await authService.register(req.body);
    return res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      data: user,
    });
  });

  login = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    const { user, accessToken, refreshToken } = await authService.login(email, password);

    return res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      data: {
        user,
        accessToken,
        refreshToken,
      },
    });
  });

  refresh = catchAsync(async (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({ success: false, message: 'Refresh token is required.' });
    }

    const { accessToken } = await authService.refresh(refreshToken);
    return res.status(200).json({
      success: true,
      data: { accessToken },
    });
  });

  logout = catchAsync(async (req, res) => {
    const { refreshToken } = req.body;
    const userId = req.user.id;

    await authService.logout(userId, refreshToken);
    return res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  });
}

module.exports = new AuthController();
