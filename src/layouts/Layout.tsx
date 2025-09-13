import { Box } from "@mui/material";
import Header from "./Header";
import Footer from "./Footer";


type LayoutProps = {
  children: React.ReactNode;
};

function Layout({ children }: LayoutProps) {
  return (
    <Box>
      <Header />
      <Box sx={{ minHeight: "80vh", px: 4, py: 2 }}>
        {children}
      </Box>
      <Footer />
    </Box>
  );
}

export default Layout;