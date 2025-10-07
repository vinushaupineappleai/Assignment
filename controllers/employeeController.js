const Employee = require('../models/employeeModel');

//Add new employee
exports.addEmployee = async (req, res) => {
    try {
        const { fullName, position, department, email } = req.body;
        const image = req.file?.filename;
        console.log('Received data:', { fullName, position, department, email, image });

        const newEmployee = new Employee({ fullName, position, department, email, image });
        await newEmployee.save();
        res.status(201).json(newEmployee);
    } catch (error) {
        res.status(400).json({meassge: error.message});
    }
};

// Get all employees or filter by department
exports.getEmployees = async (req, res) => {
  try {
    const filter = req.query.department ? { department: req.query.department } : {};
    const employees = await Employee.find(filter);
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single employee
exports.getEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: "Not Found" });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update employee
exports.updateEmployee = async (req, res) => {
  try {
    const { fullName, position, department, email } = req.body;
    const updateData = { fullName, position, department, email };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updated = await Employee.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Employee deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};