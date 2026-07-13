"use client";

import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useRole } from "@/app/providers/role-provider";
import type { Role } from "@/lib/types";

export const ContentClip = (): React.JSX.Element => {
  const router = useRouter();
  const { role, setRole } = useRole();
  const [rememberMe, setRememberMe] = useState(true);
  // Local until submit — matches prototype `login.js`: toggling the role
  // selector shouldn't persist to the shared role context until sign-in.
  const [selectedRole, setSelectedRole] = useState<Role>(role);

  // Already signed in (fake auth) — skip straight to the app.
  useEffect(() => {
    try {
      if (localStorage.getItem("titan-authed") === "1") {
        router.replace("/analytics");
      }
    } catch {
      // localStorage unavailable (private mode) — stay on sign-in.
    }
  }, [router]);

  // Persists the selected role and the fake session, then hands off to the
  // app — mirrors prototype/login.js `signIn()`.
  const handleSignIn = () => {
    setRole(selectedRole);
    try {
      localStorage.setItem("titan-authed", "1");
    } catch {
      // localStorage unavailable — proceed anyway (fake auth, prototype).
    }
    router.push("/analytics");
  };

  const featureItems = useMemo(
    () => [
      "Align objectives with weighted success criteria",
      "AI-drafted evaluations you stay in control of",
      "Employee & Leader views, one source of truth",
    ],
    [],
  );

  const socialButtons = useMemo(
    () => [
      { label: "Google", letter: "G", color: "#4285F4" },
      { label: "Microsoft", letter: "⊞", color: "#5E5E5E" },
    ],
    [],
  );

  const handleRoleChange = (
    _event: React.MouseEvent<HTMLElement>,
    newRole: Role | null,
  ) => {
    if (newRole) {
      setSelectedRole(newRole);
    }
  };

  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        bgcolor: "#d9dad8",
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        sx={{
          minHeight: "100vh",
        }}
      >
        <Box
          component="section"
          sx={{
            flex: { xs: "0 0 auto", md: "0 0 52.3%" },
            minHeight: { xs: 420, md: "100vh" },
            color: "common.white",
            background:
              "radial-gradient(circle at 30% 30%, #0b5a41 0%, #004d3a 45%, #063f31 100%)",
            display: "flex",
          }}
        >
          <Stack
            sx={{
              justifyContent: "space-between",
              width: 1,
              px: { xs: 4, md: 4.5 },
              py: { xs: 4, md: 4.5 },
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Typography
                component="span"
                sx={{
                  fontSize: 12,
                  lineHeight: 1,
                  color: "common.white",
                }}
              >
                ◆
              </Typography>
              <Typography
                variant="interSemiBold"
                component="p"
                sx={{
                  color: "common.white",
                  fontSize: "15px",
                  lineHeight: 1.2,
                  letterSpacing: 0,
                }}
              >
                Titan
              </Typography>
            </Stack>
            <Stack spacing={2.5} sx={{ maxWidth: 430, mt: { xs: 6, md: 0 } }}>
              <Typography
                variant="interBoldHero"
                component="h1"
                sx={{
                  color: "common.white",
                  maxWidth: 420,
                }}
              >
                Performance management,
                <br />
                minus the busywork.
              </Typography>
              <Typography
                variant="interMedium"
                component="p"
                sx={{
                  color: "rgba(255,255,255,0.72)",
                  maxWidth: 410,
                  lineHeight: 1.6,
                }}
              >
                Objectives, reviews, and AI-assisted insights in one calm
                workspace.
              </Typography>
              <Stack component="ul" spacing={1.75} sx={{ pt: 0.5 }}>
                {featureItems.map((item) => (
                  <Stack
                    key={item}
                    component="li"
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "flex-start" }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        color: "#A6CE39",
                        fontSize: 12,
                        lineHeight: "18px",
                        mt: "2px",
                      }}
                    >
                      ✓
                    </Typography>
                    <Typography
                      variant="interMedium"
                      component="span"
                      sx={{
                        color: "rgba(255,255,255,0.88)",
                        fontSize: "15px",
                        lineHeight: 1.45,
                      }}
                    >
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
            <Typography
              variant="body2"
              component="p"
              sx={{
                color: "rgba(255,255,255,0.45)",
                fontSize: "11px",
                fontWeight: 500,
                lineHeight: "16px",
              }}
            >
              Prototype • dummy data
            </Typography>
          </Stack>
        </Box>
        <Box
          component="section"
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: { xs: 3, sm: 5, md: 6 },
            py: { xs: 6, md: 4 },
          }}
        >
          <Stack
            spacing={2}
            sx={{
              width: 1,
              maxWidth: 284,
            }}
          >
            <Stack spacing={0.75}>
              <Typography
                variant="interExtraBold"
                component="h2"
                sx={{
                  color: "#2f312d",
                  fontSize: "25px",
                  lineHeight: 1.2,
                  letterSpacing: "-0.5px",
                }}
              >
                Welcome back
              </Typography>
              <Typography
                variant="interMedium"
                component="p"
                sx={{
                  color: "#7d8179",
                  fontSize: "14px",
                }}
              >
                Sign in to your workspace
              </Typography>
            </Stack>
            <ToggleButtonGroup
              exclusive
              value={selectedRole}
              onChange={handleRoleChange}
              fullWidth
              aria-label="Role selection"
              sx={{
                p: "2px",
                bgcolor: "transparent",
                borderColor: "#d0d3cd",
                borderRadius: "13px",
                gap: 0,
                height: 30,
              }}
            >
              <ToggleButton
                value="employee"
                aria-label="Employee"
                sx={{
                  flex: 1,
                  minHeight: 26,
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "#4b4f49",
                }}
              >
                Employee
              </ToggleButton>
              <ToggleButton
                value="leader"
                aria-label="Leader"
                sx={{
                  flex: 1,
                  minHeight: 26,
                  fontSize: "11px",
                  fontWeight: 500,
                  color: "#7d8179",
                }}
              >
                Leader
              </ToggleButton>
            </ToggleButtonGroup>
            <Stack spacing={0.75}>
              <Typography
                component="label"
                htmlFor="work-email"
                variant="body2"
                sx={{
                  color: "#666b64",
                  fontSize: "11px",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                Work email
              </Typography>
              <Box
                id="work-email"
                component="section"
                aria-label="Work email"
                sx={{
                  height: 28,
                  px: 1.25,
                  display: "flex",
                  alignItems: "center",
                  bgcolor: "#f4f5f2",
                  border: "1px solid #eceee9",
                  borderRadius: 1.5,
                }}
              >
                <Typography
                  variant="interMedium"
                  component="p"
                  sx={{
                    color: "#4c514a",
                    fontSize: "13px",
                  }}
                >
                  you@company.com
                </Typography>
              </Box>
            </Stack>
            <Stack spacing={0.75}>
              <Typography
                component="label"
                htmlFor="password"
                variant="body2"
                sx={{
                  color: "#666b64",
                  fontSize: "11px",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                Password
              </Typography>
              <Box
                id="password"
                component="section"
                aria-label="Password"
                sx={{
                  height: 28,
                  px: 1.25,
                  display: "flex",
                  alignItems: "center",
                  bgcolor: "#f4f5f2",
                  border: "1px solid #eceee9",
                  borderRadius: 1.5,
                }}
              >
                <Typography
                  component="p"
                  sx={{
                    color: "#2f312d",
                    fontSize: "16px",
                    lineHeight: 1,
                    letterSpacing: "1px",
                    fontWeight: 700,
                  }}
                >
                  ••••••••
                </Typography>
              </Box>
            </Stack>
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                pt: 0.25,
              }}
            >
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <Typography
                  component="span"
                  sx={{
                    color: "#6e736c",
                    fontSize: "10px",
                    lineHeight: 1,
                  }}
                >
                  on
                </Typography>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={rememberMe}
                      onChange={(event) => setRememberMe(event.target.checked)}
                      size="small"
                      sx={{
                        p: 0,
                        mr: 0.5,
                        "& .MuiSvgIcon-root": {
                          fontSize: 14,
                        },
                      }}
                    />
                  }
                  label="Remember me"
                  sx={{
                    m: 0,
                    gap: 0.5,
                    "& .MuiFormControlLabel-label": {
                      fontSize: "11px",
                      fontWeight: 500,
                      color: "#8a8f88",
                    },
                  }}
                />
              </Stack>
              <Typography
                component="button"
                type="button"
                sx={{
                  border: 0,
                  background: "transparent",
                  p: 0,
                  m: 0,
                  cursor: "pointer",
                  color: "#87b728",
                  fontSize: "11px",
                  fontWeight: 500,
                  lineHeight: 1.2,
                  fontFamily: "inherit",
                }}
              >
                Forgot password?
              </Typography>
            </Stack>
            <Button
              type="button"
              variant="contained"
              fullWidth
              onClick={handleSignIn}
              sx={{
                mt: 0.25,
                minHeight: 30,
                bgcolor: "#A6CE39",
                color: "#1f241d",
                borderRadius: 1.5,
                fontSize: "12px",
                fontWeight: 700,
                "&:hover": {
                  bgcolor: "#9bc233",
                },
              }}
            >
              Sign in
            </Button>
            <Stack spacing={1.5} sx={{ pt: 0.25 }}>
              <Divider
                sx={{
                  color: "#adb1ab",
                  fontSize: "10px",
                  "&::before, &::after": {
                    borderColor: "#d5d8d2",
                  },
                }}
              >
                or continue with
              </Divider>
              <Stack
                direction="row"
                spacing={2}
                sx={{ justifyContent: "space-between" }}
              >
                {socialButtons.map((item) => (
                  <Button
                    key={item.label}
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={handleSignIn}
                    startIcon={
                      <Typography
                        component="span"
                        sx={{
                          color: item.color,
                          fontSize: item.label === "Google" ? "11px" : "12px",
                          fontWeight: 700,
                          lineHeight: 1,
                        }}
                      >
                        {item.letter}
                      </Typography>
                    }
                    sx={{
                      minHeight: 30,
                      bgcolor: "#f8f8f6",
                      borderColor: "#e5e7e1",
                      color: "#4a4f48",
                      borderRadius: 1.5,
                      fontSize: "12px",
                      fontWeight: 600,
                      px: 1.25,
                      "&:hover": {
                        borderColor: "#d8dbd4",
                        bgcolor: "#f8f8f6",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Stack>
            </Stack>
            <Typography
              component="p"
              sx={{
                pt: 0.5,
                textAlign: "center",
                color: "#adb1ab",
                fontSize: "10px",
                fontWeight: 500,
                lineHeight: 1.4,
              }}
            >
              Prototype — any email and password will sign you in.
            </Typography>
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
};

export default ContentClip;
