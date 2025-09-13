import { Box, Container, Grid, Link, Typography } from '@mui/material'
import logo from "../assets/media/abstract-svgrepo-com.svg"

const Footer = () => {

    
    return (
        <Box component="footer"
            sx={{
                bgcolor: 'secondary.main',
                color: 'text.secondary',
                mt: 6,
                pt: 6,
                pb: 2,
            }}>
            <Container maxWidth="lg" sx={{ position: "relative", mb: 6,}}>
                <Grid container spacing={5} sx={{ display: 'flex', gap: 0,  }}>
                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                        <Typography variant='subtitle1' sx={{ fontWeight: 700, mb: 2, fontSize: "24px", }}>
                            Abstract
                        </Typography>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Start trial
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Pricing
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Download
                        </Link>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                        <Typography variant='subtitle1' sx={{ fontWeight: 700, mb: 2, fontSize: "24px", }}>
                            Resources
                        </Typography>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Blog
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Help Center
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Release Notes
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Status
                        </Link>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                        <Typography variant='subtitle1' sx={{ fontWeight: 700, mb: 2, fontSize: "24px", }}>
                            Community
                        </Typography>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Twitter
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            LinkedIn
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Facebook
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Dribbble
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ fontSize: '16px' }}>
                            Podcast
                        </Link>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                        <Typography variant='subtitle1' sx={{ fontWeight: 700, mb: 2, fontSize: "24px", }}>
                            Company
                        </Typography>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ mb: 1 }}>
                            About Us
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ mb: 1 }}>
                            Careers
                        </Link>
                        <Link href="#" underline='hover' color="inherit" display="block" sx={{ mb: 3.75, }}>
                            Legal
                        </Link>
                        <Typography variant='subtitle1' sx={{ fontWeight: 700, fontSize: "24px", }}>
                            Contact Us
                        </Typography>
                        <Link href="mailto:info@goabstract.com" underline="hover" color="inherit">
                            info@goabstract.com
                        </Link>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 3 }}
                        sx={{
                            mt: 6,
                            pt: 3,
                            display: "flex",
                            position: "absolute",
                            bottom: 0,
                            right: 0,
                            alignItems: "flex-end",
                        }}>
                        <Box >
                            
                            <Box component="img" src={logo} alt="Abstract Logo" sx={{ height: 40, }} />
                            
                            <Typography variant="body2" sx={{ fontSize: "20px" }}>
                                Made with ❤️ for practice. Not the real Abstract.
                            </Typography>
                            <Typography variant="body2" sx={{ fontSize: "20px" }}>
                                All rights reserved
                            </Typography>
                        </Box>
                    </Grid>
                </Grid>


            </Container>
        </Box>
    )
}

export default Footer
