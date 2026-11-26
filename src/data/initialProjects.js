export const initialProjects = [
  {
    id: "APQP-2026-001", projectId: "APQP-2026-001", customer: "ABC Automotive",
    partName: "Brake Caliper Housing", partNumber: "BC-1001", plant: "Pune Manufacturing Plant",
    projectManager: "Aarav Mehta", processEngineer: "Rahul Patil", qualityEngineer: "Sneha Joshi",
    annualVolume: "50000", targetSop: "2027-03-31", status: "In Progress", reviewStatus: "In Review",
    processFlow: [
      {id:"op-1",number:"10",name:"CNC Machining",machine:"VMC 01",inspection:"Bore diameter check"},
      {id:"op-2",number:"20",name:"Deburring & Cleaning",machine:"Deburring Station 02",inspection:"Visual inspection"},
      {id:"op-3",number:"30",name:"Final Inspection",machine:"CMM / Inspection Bench",inspection:"Dimensional verification"},
      {id:"op-4",number:"40",name:"Packing",machine:"Packing Station 01",inspection:"Packaging verification"}
    ],
    pfmea: [
      {id:"risk-1",operationId:"op-1",failure:"Bore diameter out of specification",effect:"Assembly interference at customer",cause:"Incorrect tool offset or tool wear",severity:8,occurrence:4,detection:5,action:"Verify tool offset and measure bore periodically"}
    ],
    controlPlan: [
      {id:"cp-1",operationId:"op-1",riskId:"risk-1",characteristic:"Bore diameter",specification:"As per approved drawing BC-1001",method:"Bore gauge",frequency:"First-off and every 2 hours",owner:"Quality Inspector"}
    ],
    actions: [
      {id:"act-1",title:"Confirm bore measurement method",owner:"Sneha Joshi",dueDate:"2026-12-05",status:"Open",source:"PFMEA"},
      {id:"act-2",title:"Review process flow with production",owner:"Rahul Patil",dueDate:"2026-12-08",status:"In Progress",source:"Process Flow"}
    ]
  },
  {
    id:"APQP-2026-002", projectId:"APQP-2026-002", customer:"XYZ Motors",
    partName:"Engine Mount Bracket", partNumber:"EM-2040", plant:"Chakan Plant",
    projectManager:"Priya Kulkarni", processEngineer:"Rahul Patil", qualityEngineer:"Nikhil Shah",
    annualVolume:"30000", targetSop:"2027-02-15", status:"In Progress", reviewStatus:"Not Started",
    processFlow:[
      {id:"op-5",number:"10",name:"Laser Cutting",machine:"Laser Cutter 01",inspection:"Profile check"},
      {id:"op-6",number:"20",name:"Welding",machine:"Welding Cell 03",inspection:"Weld visual check"}
    ], pfmea:[], controlPlan:[],
    actions:[{id:"act-3",title:"Complete initial process risk review",owner:"Nikhil Shah",dueDate:"2026-12-10",status:"Open",source:"PFMEA"}]
  },
  {
    id:"APQP-2026-003", projectId:"APQP-2026-003", customer:"PQR Auto",
    partName:"Transmission Cover", partNumber:"TC-3050", plant:"Pune Manufacturing Plant",
    projectManager:"Aarav Mehta", processEngineer:"Manish Rao", qualityEngineer:"Sneha Joshi",
    annualVolume:"18000", targetSop:"2026-10-30", status:"Completed", reviewStatus:"Approved",
    processFlow:[
      {id:"op-7",number:"10",name:"Casting",machine:"Die Casting Cell",inspection:"Visual check"},
      {id:"op-8",number:"20",name:"Machining",machine:"CNC 04",inspection:"Dimensional check"},
      {id:"op-9",number:"30",name:"Final Inspection",machine:"Inspection Bench",inspection:"Final verification"}
    ],
    pfmea:[{id:"risk-2",operationId:"op-8",failure:"Surface defect",effect:"Leakage risk",cause:"Tool condition",severity:7,occurrence:2,detection:3,action:"Tool inspection and first-off check"}],
    controlPlan:[{id:"cp-3",operationId:"op-8",riskId:"risk-2",characteristic:"Machined surface",specification:"As per drawing",method:"Visual and dimensional check",frequency:"First-off and hourly",owner:"Quality Inspector"}],
    actions:[{id:"act-4",title:"Close final process review",owner:"Aarav Mehta",dueDate:"2026-10-20",status:"Completed",source:"Review"}]
  }
];