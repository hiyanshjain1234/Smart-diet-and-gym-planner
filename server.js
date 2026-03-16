
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

function calculateBMI(weight, height){
    const h = height / 100;
    return (weight / (h*h)).toFixed(2);
}

app.post("/bmi",(req,res)=>{
    const {weight,height} = req.body;
    const bmi = calculateBMI(weight,height);
    res.json({bmi});
});

app.get("/workout",(req,res)=>{
    const plan = {
        monday:["Push ups","Bench press","Chest fly"],
        tuesday:["Pull ups","Deadlift","Rows"],
        wednesday:["Squats","Lunges","Leg press"],
        thursday:["Shoulder press","Lateral raise","Shrugs"],
        friday:["Biceps curl","Triceps dips","Hammer curl"]
    };
    res.json(plan);
});

app.listen(5000,()=>{
    console.log("Server running on port 5000");
});
