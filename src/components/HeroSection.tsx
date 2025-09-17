import { Box, InputBase, Typography } from '@mui/material'
import EastIcon from '@mui/icons-material/East';

const HeroSection = () => {
    return (
        <Box
            sx={{
                backgroundColor: '#dadbf1',
                p: "80px 30px 115px",
                textAlign: "center",
            }}>
            <Typography variant='h2'
                sx={{
                    fontWeight: 400,
                    fontSize: { xs: "2rem", md: "3.5rem", lg: "5rem" },
                    mb: 3,
                    letterSpacing: "-4px",
                }}>
                How can we help?
            </Typography>

            <Box sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                maxWidth: "720px",
                mx: "auto",
                borderRadius: "4px",
                backgroundColor: "#fff",
                border: "1px solid black",
                p: 2,
                boxShadow: "0 9px 14px 0 rgba(0, 0, 0, 0.1);"
            }}>
                <InputBase placeholder='Search'
                    sx={{
                        ml: 1,
                        width: "100%",
                        fontSize: "20px",
                        '& .MuiInputBase-input': {
                            p: 0.2,
                        },
                    }}
                    inputProps={{ "aria-label": "search" }} />
                <EastIcon sx={{ color: "black", 
                ":hover":{
                     color: "#4C5FD5",
                } 
                }}  />
            </Box>
        </Box>
    )
}

export default HeroSection
