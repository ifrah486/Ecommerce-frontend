import React from "react";
import { Typography } from "@mui/material";

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <Typography>Error occurred. Please try again.</Typography>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;