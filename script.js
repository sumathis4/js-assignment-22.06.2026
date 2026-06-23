// Task 1: Employee Details
{
  let employeeDetails = {

    name: prompt("Enter Employee Name:"),
    age: prompt("Enter Employee Age:"),
    department: prompt("Enter Employee Department:"),
    salary: Number(prompt("Enter Employee Salary:"))
  };

  console.log("Employee Details");
  console.log("Name:", employeeDetails.name);
  console.log("Age:", employeeDetails.age);
  console.log("Department:", employeeDetails.department);
  console.log("Salary:", employeeDetails.salary);

  if (employeeDetails.salary > 30000) {
    console.log("Eligible for Bonus");
  } else {
    console.log("Not Eligible");
  }
}

// Task 2: Supermarket Billing
{
  let productName = prompt("Enter Product Name:");
  let price = Number(prompt("Enter Product Price:"));
  let quantity = Number(prompt("Enter Quantity:"));

  let totalBill = price * quantity;
  let finalAmount = totalBill;

  if (totalBill > 5000) {
    finalAmount = totalBill - (totalBill * 10 / 100);
  }

  console.log("Product:", productName);
  console.log("Total Bill:", totalBill);
  console.log("Final Amount:", finalAmount);
}

// Task 3: Student Result Portal
{
  let studentName = prompt("Enter Student Name:");
  let marks = Number(prompt("Enter Marks:"));

  console.log("Student Name:", studentName);

  if (marks >= 90) {
    console.log("Grade A");
  } else if (marks >= 75) {
    console.log("Grade B");
  } else if (marks >= 50) {
    console.log("Grade C");
  } else {
    console.log("Fail");
  }
}

// Task 4: Bank ATM Eligibility
{
  let userName = prompt("Enter User Name:");
  let balance = Number(prompt("Enter Account Balance:"));
  let withdraw = Number(prompt("Enter Withdrawal Amount:"));

  if (withdraw <= balance) 
    {
    console.log("Transaction Successful");
  }
   else {
    console.log("Insufficient Balance");
  }
}

// Task 5: Login Validation
{
  let username = "admin";
  let password = "12345";

  let user = prompt("Enter Username:");
  let pass = prompt("Enter Password:");

  if (user === username && pass === password) 
    {
    console.log("Login Successful");
  }
   else {
    console.log("Invalid Username or Password");
  }
}

// Task 6: Online Food Order
{
  let foods = [
    "Pizza",
    "Burger",
    "Dosa",
    "Biryani",
    "Pasta",
    "Sandwich",
    "Fried Rice",
    "Ice Cream"
  ];

  console.log("First Item:", foods[0]);
  console.log("Last Item:", foods[foods.length - 1]);
  console.log("Total Items:", foods.length);

  for (let item of foods) {
    console.log(item);
  }
}

// Task 7: Company Employee Directory
{
  let employeeDirectory = {
    name: "Naveen",
    age: 25,
    department: "IT",
    salary: 40000,
    experience: "3 Years"
  };

  for (let key in employeeDirectory) {
    console.log(key + " : " + employeeDirectory[key]);
  }
}

// Task 8: Traffic Signal System
{
  let signal = prompt("Enter Signal Color:");

  switch (signal.toLowerCase()) {
    case "red":
      console.log("Stop");
      break;

    case "yellow":
      console.log("Ready");
      break;

    case "green":
      console.log("Go");
      break;

    default:
      console.log("Invalid Signal");
  }
}

// Task 9: Age Category Checker
{
  let age = Number(prompt("Enter Age:"));

  if (age >= 0 && age <= 12) {
    console.log("Child");
  } else if (age <= 19) {
    console.log("Teenager");
  } else if (age <= 59) {
    console.log("Adult");
  } else {
    console.log("Senior Citizen");
  }
}

// Task 10: Employee Attendance
{
  let empName = prompt("Enter Employee Name:");
  let attendance = prompt("Enter Attendance (Present/Absent):");

  console.log("Welcome " + empName);

  let status =
    attendance.toLowerCase() === "present"
      ? "Attendance: Present"
      : "Attendance: Absent";

  console.log(status);
}
