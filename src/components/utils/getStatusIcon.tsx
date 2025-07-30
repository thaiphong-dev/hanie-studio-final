import {
  CheckCircle as CheckCircleIcon,
  AccessTime as AccessTimeIcon,
  AutoAwesome as AutoAwesomeIcon,
  Error as ErrorIcon,
} from "@mui/icons-material";
import { SvgIconProps } from "@mui/material";

export const getStatusIcon = (status: string, props?: SvgIconProps) => {
  const defaultProps: SvgIconProps = {
    fontSize: "small",
    ...props,
  };

  switch (status) {
    case "confirmed":
      return <CheckCircleIcon {...defaultProps} color="success" />;
    case "pending":
      return <AccessTimeIcon {...defaultProps} color="warning" />;
    case "completed":
      return <AutoAwesomeIcon {...defaultProps} color="info" />;
    case "cancelled":
      return <ErrorIcon {...defaultProps} color="error" />;
    default:
      return null;
  }
};
