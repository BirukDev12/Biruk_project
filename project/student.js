document.addEventListener("DOMContentLoaded", () => {
  
  const studentForm = document.getElementById("studentForm");
  const studentTableBody = document.getElementById("studentTableBody");
  const searchInput = document.getElementById("searchInput");
  const studentModalElement = document.getElementById("studentModal");

  const studentId = document.getElementById("studentId");
  const studentName = document.getElementById("studentName");
  const studentEmail = document.getElementById("studentEmail");
  const studentDepartment = document.getElementById("studentDepartment");
  const studentYear = document.getElementById("studentYear");

  const editIndex = document.getElementById("editIndex");
  const modalTitle = document.getElementById("modalTitle");
  const saveButton = document.getElementById("saveButton");

  const totalStudents = document.getElementById("totalStudents");
  const newStudents = document.getElementById("newStudents");
  const departments = document.getElementById("departments");
  const studentCount = document.getElementById("studentCount");

  const studentModal = bootstrap.Modal.getOrCreateInstance(studentModalElement);

  
  let students = [];

  try {
    students = JSON.parse(localStorage.getItem("birukStudents")) || [];

    if (!Array.isArray(students)) {
      students = [];
    }
  } catch {
    students = [];
  }

  
  function saveStudents() {
    localStorage.setItem("birukStudents", JSON.stringify(students));
  }

  
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      };

      return entities[character];
    });
  }

  // UPDATE STATISTICS
  function updateStatistics() {
    totalStudents.textContent = students.length;

    const currentMonth = new Date().toISOString().slice(0, 7);

    const newCount = students.filter((student) => {
      return student.createdAt?.startsWith(currentMonth);
    }).length;

    newStudents.textContent = newCount;

    const uniqueDepartments = new Set(
      students.map((student) => student.department),
    );

    departments.textContent = uniqueDepartments.size;
  }

  // DISPLAY STUDENTS
  function displayStudents() {
    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredStudents = students.filter((student) => {
      return (
        student.id.toLowerCase().includes(searchValue) ||
        student.name.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue) ||
        student.department.toLowerCase().includes(searchValue) ||
        student.year.toLowerCase().includes(searchValue)
      );
    });

    studentTableBody.innerHTML = "";

    if (filteredStudents.length === 0) {
      studentTableBody.innerHTML = `
        <tr>
          <td colspan="6">
            <div class="empty-state">
              <i class="bi bi-person-x"></i>
              <h5>No Students Found</h5>
              <p>Try another search or add a student.</p>
            </div>
          </td>
        </tr>
      `;
    } else {
      filteredStudents.forEach((student) => {
        const originalIndex = students.indexOf(student);

        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${escapeHTML(student.id)}</td>
          <td>${escapeHTML(student.name)}</td>
          <td>${escapeHTML(student.email)}</td>
          <td>${escapeHTML(student.department)}</td>
          <td>${escapeHTML(student.year)}</td>

          <td>
            <button
              class="btn edit-btn"
              data-action="edit"
              data-index="${originalIndex}"
              type="button"
              aria-label="Edit student"
            >
              <i class="bi bi-pencil-square"></i>
            </button>

            <button
              class="btn delete-btn"
              data-action="delete"
              data-index="${originalIndex}"
              type="button"
              aria-label="Delete student"
            >
              <i class="bi bi-trash"></i>
            </button>
          </td>
        `;

        studentTableBody.appendChild(row);
      });
    }

    studentCount.textContent = `Showing ${filteredStudents.length} students`;

    updateStatistics();
  }

  // RESET FORM
  function resetForm() {
    studentForm.reset();
    editIndex.value = "";

    modalTitle.textContent = "Add New Student";
    saveButton.textContent = "Save Student";
  }

  // ADD OR UPDATE STUDENT
  studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const id = studentId.value.trim();
    const name = studentName.value.trim();
    const email = studentEmail.value.trim();
    const department = studentDepartment.value;
    const year = studentYear.value;

    if (!id || !name || !email || !department || !year) {
      alert("Please complete all fields.");
      return;
    }

    const currentIndex = editIndex.value;

    // CHECK DUPLICATE STUDENT ID
    const duplicate = students.some((student, index) => {
      return (
        student.id.toLowerCase() === id.toLowerCase() &&
        index !== Number(currentIndex)
      );
    });

    if (duplicate) {
      alert("This Student ID already exists.");
      studentId.focus();
      return;
    }

    const studentData = {
      id,
      name,
      email,
      department,
      year,
    };

    // EDIT EXISTING STUDENT
    if (currentIndex !== "") {
      const index = Number(currentIndex);

      studentData.createdAt = students[index].createdAt;

      students[index] = studentData;

      alert("Student updated successfully!");
    }

    // ADD NEW STUDENT
    else {
      studentData.createdAt = new Date().toISOString();

      students.push(studentData);

      alert("Student added successfully!");
    }

    saveStudents();
    displayStudents();
    resetForm();
    studentModal.hide();
  });

  // EDIT AND DELETE BUTTONS
  studentTableBody.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const index = Number(button.dataset.index);

    if (!Number.isInteger(index) || !students[index]) return;

    const action = button.dataset.action;

    // EDIT
    if (action === "edit") {
      const student = students[index];

      studentId.value = student.id;
      studentName.value = student.name;
      studentEmail.value = student.email;
      studentDepartment.value = student.department;
      studentYear.value = student.year;

      editIndex.value = index;

      modalTitle.textContent = "Edit Student";
      saveButton.textContent = "Update Student";

      studentModal.show();
    }

    // DELETE
    if (action === "delete") {
      const confirmDelete = confirm(
        `Are you sure you want to delete ${students[index].name}?`,
      );

      if (confirmDelete) {
        students.splice(index, 1);

        saveStudents();
        displayStudents();

        alert("Student deleted successfully!");
      }
    }
  });

  // SEARCH
  searchInput.addEventListener("input", displayStudents);

  // RESET FORM WHEN MODAL CLOSES
  studentModalElement.addEventListener("hidden.bs.modal", resetForm);

  // INITIAL DISPLAY
  displayStudents();
});
