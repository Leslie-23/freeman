import {
  FormHelperText,
  Stack,
  TextField,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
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
  signupAsync,
  selectSignupStatus,
  selectSignupError,
  clearSignupError,
  resetSignupStatus,
} from "../AuthSlice";
import { toast } from "react-toastify";
import { MotionConfig, motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  CheckCircle,
  UserPlus,
} from "lucide-react";

export const Signup = () => {
  const dispatch = useDispatch();
  const status = useSelector(selectSignupStatus);
  const error = useSelector(selectSignupError);
  const loggedInUser = useSelector(selectLoggedInUser);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm();
  const navigate = useNavigate();
  const theme = useTheme();
  const is900 = useMediaQuery(theme.breakpoints.down(900));
  const is480 = useMediaQuery(theme.breakpoints.down(480));
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

  const passwordValue = watch("password");

  // handles user redirection
  useEffect(() => {
    if (loggedInUser && !loggedInUser?.isVerified) {
      navigate("/verify-otp");
    } else if (loggedInUser) {
      navigate("/");
    }
  }, [loggedInUser]);

  // handles signup error and toast them
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  useEffect(() => {
    if (status === "fullfilled") {
      toast.success(
        "Welcome! Verify your email to start shopping on mern-ecommerce."
      );
      reset();
    }
    return () => {
      dispatch(clearSignupError());
      dispatch(resetSignupStatus());
    };
  }, [status]);

  // this function handles signup and dispatches the signup action with credentails that api requires
  const handleSignup = (data) => {
    const cred = { ...data };
    delete cred.confirmPassword;
    dispatch(signupAsync(cred));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  // Password strength indicator
  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, color: "#f44336", label: "Weak" };

    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;

    let color = "#f44336";
    let label = "Weak";
    if (strength >= 75) {
      color = "#4caf50";
      label = "Strong";
    } else if (strength >= 50) {
      color = "#ff9800";
      label = "Medium";
    }

    return { strength, color, label };
  };

  const passwordStrength = getPasswordStrength(passwordValue);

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
              "radial-gradient(circle at 70% 20%, rgba(120, 119, 198, 0.3) 0%, transparent 50%)",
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
            <Stack alignItems={"center"} spacing={2} mb={3}>
              <Box
                sx={{
                  background: "rgba(255, 255, 255, 0.2)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "50%",
                  padding: "12px",
                  border: "2px solid rgba(255, 255, 255, 0.3)",
                }}
              >
                <UserPlus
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
                Join Online Shop
              </Typography>
              <Typography
                color="rgba(255,255,255,0.8)"
                variant="body1"
                textAlign="center"
                sx={{
                  textShadow: "0 1px 2px rgba(0,0,0,0.2)",
                }}
              >
                Create your account and start shopping
              </Typography>
            </Stack>
          </motion.div>

          {/* Signup Form */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ width: "100%" }}
          >
            <Stack
              spacing={2.5}
              width={"100%"}
              component={"form"}
              noValidate
              onSubmit={handleSubmit(handleSignup)}
              sx={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(20px)",
                borderRadius: "24px",
                padding: "2rem",
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                border: "1px solid rgba(255,255,255,0.3)",
                maxHeight: "75vh",
                overflowY: "auto",
              }}
            >
              {/* Name Field */}
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Stack spacing={1}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <User size={18} color={theme.palette.primary.main} />
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color="text.secondary"
                    >
                      Full Name
                    </Typography>
                  </Stack>
                  <TextField
                    fullWidth
                    variant="outlined"
                    size="small"
                    {...register("name", { required: "Username is required" })}
                    placeholder="Enter your full name"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "12px",
                        backgroundColor: "rgba(255,255,255,0.8)",
                      },
                    }}
                  />
                  {errors.name && (
                    <FormHelperText error sx={{ fontSize: "0.75rem", mt: 0.5 }}>
                      {errors.name.message}
                    </FormHelperText>
                  )}
                </Stack>
              </motion.div>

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
                      pattern: {
                        value:
                          /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm,
                        message: `at least 8 characters, must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number, Can contain special characters`,
                      },
                    })}
                    placeholder="Create a strong password"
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

                  {/* Password Strength Indicator */}
                  {passwordValue && (
                    <Stack spacing={0.5} mt={1}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Typography variant="caption" color="text.secondary">
                          Password strength:
                        </Typography>
                        <Typography
                          variant="caption"
                          fontWeight={600}
                          color={passwordStrength.color}
                        >
                          {passwordStrength.label}
                        </Typography>
                      </Stack>
                      <Box
                        sx={{
                          width: "100%",
                          height: "4px",
                          backgroundColor: "#e0e0e0",
                          borderRadius: "2px",
                          overflow: "hidden",
                        }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${passwordStrength.strength}%` }}
                          transition={{ duration: 0.5 }}
                          style={{
                            height: "100%",
                            backgroundColor: passwordStrength.color,
                            borderRadius: "2px",
                          }}
                        />
                      </Box>
                    </Stack>
                  )}

                  {errors.password && (
                    <FormHelperText error sx={{ fontSize: "0.75rem", mt: 0.5 }}>
                      {errors.password.message}
                    </FormHelperText>
                  )}
                </Stack>
              </motion.div>

              {/* Confirm Password Field */}
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                <Stack spacing={1}>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Lock size={18} color={theme.palette.primary.main} />
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color="text.secondary"
                    >
                      Confirm Password
                    </Typography>
                  </Stack>
                  <TextField
                    type={showConfirmPassword ? "text" : "password"}
                    fullWidth
                    variant="outlined"
                    size="small"
                    {...register("confirmPassword", {
                      required: "Confirm Password is required",
                      validate: (value) =>
                        value === passwordValue || "Passwords don't match",
                    })}
                    placeholder="Confirm your password"
                    InputProps={{
                      endAdornment: (
                        <Box
                          onClick={toggleConfirmPasswordVisibility}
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
                          {showConfirmPassword ? (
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
                  {errors.confirmPassword && (
                    <FormHelperText error sx={{ fontSize: "0.75rem", mt: 0.5 }}>
                      {errors.confirmPassword.message}
                    </FormHelperText>
                  )}
                </Stack>
              </motion.div>

              {/* Password Requirements */}
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                transition={{ duration: 0.3 }}
              >
                <Stack
                  spacing={1}
                  sx={{
                    backgroundColor: "rgba(0,0,0,0.02)",
                    p: 2,
                    borderRadius: "12px",
                  }}
                >
                  <Typography
                    variant="caption"
                    fontWeight={600}
                    color="text.secondary"
                  >
                    Password must contain:
                  </Typography>
                  <Stack spacing={0.5}>
                    {[
                      {
                        text: "At least 8 characters",
                        met: passwordValue?.length >= 8,
                      },
                      {
                        text: "One uppercase letter",
                        met: /[A-Z]/.test(passwordValue),
                      },
                      {
                        text: "One lowercase letter",
                        met: /[a-z]/.test(passwordValue),
                      },
                      { text: "One number", met: /[0-9]/.test(passwordValue) },
                    ].map((req, index) => (
                      <Stack
                        key={index}
                        direction="row"
                        alignItems="center"
                        spacing={1}
                      >
                        <CheckCircle
                          size={14}
                          color={req.met ? "#4caf50" : "#9e9e9e"}
                        />
                        <Typography
                          variant="caption"
                          color={req.met ? "text.primary" : "text.disabled"}
                          sx={{
                            textDecoration: req.met ? "none" : "line-through",
                          }}
                        >
                          {req.text}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Stack>
              </motion.div>

              {/* Signup Button */}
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
                    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                    "&:hover": {
                      boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                      transform: "translateY(-1px)",
                    },
                  }}
                  loading={status === "pending"}
                  type="submit"
                  variant="contained"
                  endIcon={<ArrowRight size={20} />}
                >
                  {status === "pending"
                    ? "Creating Account..."
                    : "Create Account"}
                </LoadingButton>
              </motion.div>

              {/* Links Section */}
              <Stack spacing={2} mt={1}>
                <MotionConfig transition={{ duration: 0.2 }}>
                  <Stack
                    direction="row"
                    justifyContent="center"
                    spacing={1}
                    alignItems="center"
                  >
                    <Typography variant="body2" color="text.secondary">
                      Already have an account?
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
                        to={"/login"}
                        component={Link}
                      >
                        Sign In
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
            style={{ marginTop: "1.5rem" }}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Sparkles size={16} color="rgba(255,255,255,0.6)" />
              <Typography
                variant="caption"
                color="rgba(255,255,255,0.6)"
                textAlign="center"
              >
                Start your shopping journey today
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
          onSubmit={handleSubmit(handleSignup)}
        >
          <MotionConfig whileHover={{ y: -5 }}>
            <motion.div>
              <TextField
                fullWidth
                {...register("name", { required: "Username is required" })}
                placeholder="Username"
              />
              {errors.name && (
                <FormHelperText error>{errors.name.message}</FormHelperText>
              )}
            </motion.div>

            <motion.div>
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
                <FormHelperText error>{errors.email.message}</FormHelperText>
              )}
            </motion.div>

            <motion.div>
              <TextField
                fullWidth
                {...register("password", {
                  required: "Password is required",
                  pattern: {
                    value:
                      /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm,
                    message: `at least 8 characters, must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number, Can contain special characters`,
                  },
                })}
                placeholder="Password"
              />
              {errors.password && (
                <FormHelperText error>{errors.password.message}</FormHelperText>
              )}
            </motion.div>

            <motion.div>
              <TextField
                fullWidth
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  validate: (value, fromValues) =>
                    value === fromValues.password || "Passwords doesn't match",
                })}
                placeholder="Confirm Password"
              />
              {errors.confirmPassword && (
                <FormHelperText error>
                  {errors.confirmPassword.message}
                </FormHelperText>
              )}
            </motion.div>
          </MotionConfig>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 1 }}>
            <LoadingButton
              sx={{ height: "2.5rem" }}
              fullWidth
              loading={status === "pending"}
              type="submit"
              variant="contained"
            >
              Signup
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
                  to={"/login"}
                  component={Link}
                >
                  Already a member?{" "}
                  <span style={{ color: theme.palette.primary.dark }}>
                    Login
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
