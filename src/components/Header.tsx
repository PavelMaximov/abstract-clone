import { AppBar, Box, Button, InputBase, Toolbar, Typography } from '@mui/material'
import logo from "../assets/media/abstract-svgrepo-com.svg"
import { useTheme } from '@mui/material/styles';
import SearchIcon from "@mui/icons-material/Search";


const Header = () => {
    const theme = useTheme();
    return (
        <AppBar position="static" color="secondary" elevation={0}>
            <Toolbar
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    maxWidth: "1900px",
                    width: "90%",
                    m: { xs: theme.spacing(1, 1), sm: theme.spacing(1.5, 4), md: theme.spacing(1.5, 8), lg: theme.spacing(1.5, 9.375) },

                }}

            >
                <Box sx={{ display: 'flex', alignItems: 'center', }}>
                    <Box component="img" src={logo} alt="Abstract Logo" sx={{ height: 40, }} />
                    <Typography variant="h6" sx={{ fontWeight: 700, fontSize: "22px", pl: 0.5, }}>
                        Abstract
                    </Typography>
                    <Typography variant="h6"
                        sx={{
                            fontWeight: 500,
                            fontSize: "24px",
                            borderLeft: "2px solid",
                            pl: 1.5,
                            ml: 1.5,
                            lineHeight: "33px",

                        }}
                    >
                        Help Center
                    </Typography>
                </Box >

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: theme.palette.background.paper,
                        px: 2,
                        py: 1.25,
                        borderRadius: '8px',
                    }}>
                        <SearchIcon color="action" />
                        <InputBase
                            placeholder='Search'
                            sx={{
                                ml: 1,
                                width: "200px",
                                fontSize: "20px",
                                '& .MuiInputBase-input': {
                                    p: 0.2,
                                },
                            }}
                            inputProps={{ "aria-label": "search" }}
                        />
                    </Box>
                    <Button
                        variant="outlined"
                        sx={{
                            textTransform: 'none',
                            fontWeight: 400,
                            borderRadius: '8px',
                            px: 3.4,
                            py: 0.52,

                            color: '#fff',
                            borderColor: '#fff',
                            backgroundColor: '#191a1b',
                            fontSize: theme.typography.button.fontSize,
                            
                        }}
                    >
                        Submit a request
                    </Button>
                    <Button variant="contained"
                        sx={{
                            textTransform: 'none',
                            fontWeight: 400,
                            borderRadius: '8px',
                            px: 3.4,
                            py: 0.52,
                            fontSize: theme.typography.button.fontSize,
                            ":hover":{
                     color: "black",
                     backgroundColor: "#fff",
                }
                        }}>
                        Sign in
                    </Button>
                </Box>


            </Toolbar>
        </AppBar>
    )
}


export default Header