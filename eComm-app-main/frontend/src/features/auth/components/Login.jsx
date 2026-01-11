import {
  Box,
  FormHelperText,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import React, { useEffect } from "react";
import Lottie from "lottie-react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  ecommerceOutlookAnimation,
  shoppingBagAnimation,
} from "../../../assets";
import { useDispatch, useSelector } from "react-redux";
import { LoadingButton } from "@mui/lab";
import {
  selectLoggedInUser,
  loginAsync,
  selectLoginStatus,
  selectLoginError,
  clearLoginError,
  resetLoginStatus,
} from "../AuthSlice";
import { toast } from "react-toastify";
import { MotionConfig, motion } from "framer-motion";
import {
  Smartphone,
  Lock,
  Mail,
  ShoppingBag,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const Login = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectLoginStatus);
  const error = useSelector(selectLoginError);
  const loggedInUser = useSelector(selectLoggedInUser);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));
  const is480 = useMediaQuery(theme.breakpoints.down(480));
  const [showPassword, setShowPassword] = React.useState(false);

  // handles user redirection
  useEffect(() => {
    if (loggedInUser && loggedInUser?.isVerified) {
      navigate("/");
    } else if (loggedInUser && !loggedInUser?.isVerified) {
      navigate("/verify-otp");
    }
  }, [loggedInUser]);

  // handles login error and toast them
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  // handles login status and dispatches reset actions to relevant states in cleanup
  useEffect(() => {
    if (status === "fullfilled" && loggedInUser?.isVerified === true) {
      toast.success(`Welcome back!`);
      reset();
    }
    return () => {
      dispatch(clearLoginError());
      dispatch(resetLoginStatus());
    };
  }, [status]);

  const handleLogin = (data) => {
    const cred = { ...data };
    delete cred.confirmPassword;
    dispatch(loginAsync(cred));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Mobile-specific enhanced design
  if (is480) {
    return (
      <Stack
        width={"100vw"}
        height={"100vh"}
        sx={{
          background: "linear-gradient(135deg, #33eb00ff 0%, #2db8c5ff 100%)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Animated background elements */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 30% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)",
            zIndex: 0,
          }}
        />

        <Stack
          width={"100%"}
          height={"100%"}
          justifyContent={"center"}
          alignItems={"center"}
          px={2}
          zIndex={1}
          position={"relative"}
        >
          {/* Header with icon */}
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Stack alignItems={"center"} spacing={2} mb={4}>
              <Box
                sx={{
                  background: "rgba(255, 255, 255, 0.2)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "50%",
                  padding: "12px",
                  border: "2px solid rgba(255, 255, 255, 0.3)",
                }}
              >
                <ShoppingBag
                  size={32}
                  color="white"
                  style={{
                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
                  }}
                />
              </Box>
              <Typography
                variant="h3"
                fontWeight={700}
                color="white"
                textAlign="center"
                sx={{
                  textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                }}
              >
                Online Shop
              </Typography>
              <Typography
                color="rgba(255,255,255,0.8)"
                variant="body1"
                textAlign="center"
                sx={{
                  textShadow: "0 1px 2px rgba(0,0,0,0.2)",
                }}
              >
                Welcome back! Sign in to continue
              </Typography>
            </Stack>
          </motion.div>

          {/* Login Form */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ width: "100%" }}
          >
            <Stack
              spacing={3}
              width={"100%"}
              component={"form"}
              noValidate
              onSubmit={handleSubmit(handleLogin)}
              sx={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(20px)",
                borderRadius: "24px",
                padding: "2rem",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              {/* Email Field */}
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Stack spacing={1}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Mail size={18} color={theme.palette.primary.main} />
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color="text.secondary"
                    >
                      Email Address
                    </Typography>
                  </Stack>
                  <TextField
                    fullWidth
                    variant="outlined"
                    size="small"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value:
                          /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g,
                        message: "Enter a valid email",
                      },
                    })}
                    placeholder="your@email.com"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "rgba(255,255,255,0.8)",
                      },
                    }}
                  />
                  {errors.email && (
                    <FormHelperText error sx={{ fontSize: "0.75rem", mt: 0.5 }}>
                      {errors.email.message}
                    </FormHelperText>
                  )}
                </Stack>
              </motion.div>

              {/* Password Field */}
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Stack spacing={1}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Lock size={18} color={theme.palette.primary.main} />
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color="text.secondary"
                    >
                      Password
                    </Typography>
                  </Stack>
                  <TextField
                    type={showPassword ? "text" : "password"}
                    fullWidth
                    variant="outlined"
                    size="small"
                    {...register("password", {
                      required: "Password is required",
                    })}
                    placeholder="Enter your password"
                    InputProps={{
                      endAdornment: (
                        <Box
                          onClick={togglePasswordVisibility}
                          sx={{
                            cursor: "pointer",
                            padding: "4px",
                            display: "flex",
                            alignItems: "center",
                            color: "text.secondary",
                            "&:hover": {
                              color: "primary.main",
                            },
                          }}
                        >
                          {showPassword ? (
                            <EyeOff size={18} />
                          ) : (
                            <Eye size={18} />
                          )}
                        </Box>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "rgba(255,255,255,0.8)",
                      },
                    }}
                  />
                  {errors.password && (
                    <FormHelperText error sx={{ fontSize: "0.75rem", mt: 0.5 }}>
                      {errors.password.message}
                    </FormHelperText>
                  )}
                </Stack>
              </motion.div>

              {/* Login Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{ marginTop: "1rem" }}
              >
                <LoadingButton
                  fullWidth
                  sx={{
                    height: "3rem",
                    borderRadius: "12px",
                    background:
                      "linear-gradient(135deg, #33eb00ff 0%, #2db8c5ff 100%)",
                    color: "white",
                    fontWeight: 600,
                    fontSize: "1rem",
                    boxShadow: "0 4px 15px #33eb00ff",
                    "&:hover": {
                      boxShadow: "0 6px 20px , #2db8c5ff",
                      transform: "translateY(-1px)",
                    },
                  }}
                  loading={status === "pending"}
                  type="submit"
                  variant="contained"
                  endIcon={<ArrowRight size={20} />}
                >
                  {status === "pending" ? "Signing in..." : "Sign In"}
                </LoadingButton>
              </motion.div>

              {/* Links Section */}
              <Stack spacing={2} mt={2}>
                <MotionConfig transition={{ duration: 0.2 }}>
                  <motion.div whileHover={{ x: 4 }} whileTap={{ scale: 0.95 }}>
                    <Typography
                      sx={{
                        textDecoration: "none",
                        color: "primary.main",
                        fontWeight: 500,
                        textAlign: "center",
                        fontSize: "0.9rem",
                      }}
                      to={"/forgot-password"}
                      component={Link}
                    >
                      Forgot your password?
                    </Typography>
                  </motion.div>

                  <Stack
                    direction="row"
                    justifyContent="center"
                    spacing={1}
                    alignItems="center"
                  >
                    <Typography variant="body2" color="text.secondary">
                      New here?
                    </Typography>
                    <motion.div
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Typography
                        sx={{
                          textDecoration: "none",
                          color: "primary.main",
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                        to={"/signup"}
                        component={Link}
                      >
                        Create Account
                      </Typography>
                    </motion.div>
                  </Stack>
                </MotionConfig>
              </Stack>
            </Stack>
          </motion.div>

          {/* Footer decorative element */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            style={{ marginTop: "2rem" }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Sparkles size={16} color="rgba(255,255,255,0.6)" />
              <Typography
                variant="caption"
                color="rgba(255,255,255,0.6)"
                textAlign="center"
              >
                Shop smart, live better
              </Typography>
              <Sparkles size={16} color="rgba(255,255,255,0.6)" />
            </Stack>
          </motion.div>
        </Stack>
      </Stack>
    );
  }

  // Original desktop design
  return (
    <Stack
      width={"100vw"}
      height={"100vh"}
      flexDirection={"row"}
      sx={{ overflowY: "hidden" }}
    >
      {!is900 && (
        <Stack bgcolor={"black"} flex={1} justifyContent={"center"}>
          <Lottie animationData={ecommerceOutlookAnimation} />
        </Stack>
      )}

      <Stack flex={1} justifyContent={"center"} alignItems={"center"}>
        <Stack
          flexDirection={"row"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Stack rowGap={".4rem"}>
            <Typography
              variant="h2"
              sx={{ wordBreak: "break-word" }}
              fontWeight={600}
            >
              Online Shop
            </Typography>
            <Typography
              alignSelf={"flex-end"}
              color={"GrayText"}
              variant="body2"
            >
              - Shop Anything
            </Typography>
          </Stack>
        </Stack>

        <Stack
          mt={4}
          spacing={2}
          width={is480 ? "95vw" : "28rem"}
          component={"form"}
          noValidate
          onSubmit={handleSubmit(handleLogin)}
        >
          <motion.div whileHover={{ y: -5 }}>
            <TextField
              fullWidth
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value:
                    /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g,
                  message: "Enter a valid email",
                },
              })}
              placeholder="Email"
            />
            {errors.email && (
              <FormHelperText sx={{ mt: 1 }} error>
                {errors.email.message}
              </FormHelperText>
            )}
          </motion.div>

          <motion.div whileHover={{ y: -5 }}>
            <TextField
              type="password"
              fullWidth
              {...register("password", { required: "Password is required" })}
              placeholder="Password"
            />
            {errors.password && (
              <FormHelperText sx={{ mt: 1 }} error>
                {errors.password.message}
              </FormHelperText>
            )}
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 1 }}>
            <LoadingButton
              fullWidth
              sx={{ height: "2.5rem" }}
              loading={status === "pending"}
              type="submit"
              variant="contained"
            >
              Login
            </LoadingButton>
          </motion.div>

          <Stack
            flexDirection={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
            flexWrap={"wrap-reverse"}
          >
            <MotionConfig whileHover={{ x: 2 }} whileTap={{ scale: 1.05 }}>
              <motion.div>
                <Typography
                  mr={"1.5rem"}
                  sx={{ textDecoration: "none", color: "text.primary" }}
                  to={"/forgot-password"}
                  component={Link}
                >
                  Forgot password
                </Typography>
              </motion.div>

              <motion.div>
                <Typography
                  sx={{ textDecoration: "none", color: "text.primary" }}
                  to={"/signup"}
                  component={Link}
                >
                  Don't have an account?{" "}
                  <span style={{ color: theme.palette.primary.dark }}>
                    Register
                  </span>
                </Typography>
              </motion.div>
            </MotionConfig>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};
