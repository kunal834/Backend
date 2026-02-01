import Express from "express";

const app = Express(); // Creating an Express application
const PORT = 5000; // Defining the port number



app.get("/", (req,res) =>{
    res.json({
        Message: "server is running successfully",
        success: true

    })   

})

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});