$(document).ready(function () {
    let employees = [];
    let departments = [];
    let managers = [];

    // Initialize DataTable
    const table = $("#my-employees-list").DataTable({
        data: [],
        columns: [
            { title: "Email", data: "email" },
            { title: "Name", data: "name" },
            { title: "Phone", data: "phone" },
            { title: "City", data: "city" },
            { title: "Department", data: "department_name" },
            { title: "Department Code", data: "department_code" },
            { title: "Role", data: "role" },
            { title: "View Details", data: "view_details" },
            { title: "Action", data: "action" },
        ],
    });
x
    // ========================== FETCH FUNCTIONS ===========================

    async function fetchDummy() {
        return await $.getJSON("../data/dummy_data.json");
    }

    async function renderTableFields() {
        try {
            const response = await fetchDummy();
            employees = response.getMyEmployees;

            if (employees?.success && Array.isArray(employees.data)) {
                table.clear();
                employees.data.forEach((emp) => {
                    table.row.add({
                        email: emp.email || "N/A",
                        name: emp.name || "N/A",
                        phone: emp.phone || "N/A",
                        city: emp.city || "N/A",
                        department_name: emp.department_name || "N/A",
                        department_code: emp.department_code || "N/A",
                        role:
                            emp.role === "MANAGER"
                                ? `<p class='text-green-500 font-semibold'>${emp.role}</p>`
                                : emp.role === "EMPLOYEE"
                                ? `<p class='text-red-500 font-semibold'>${emp.role}</p>`
                                : `<p class='text-blue-500'>N/A</p>`,
                        view_details: `
                            <button type="button" class="employee-view-details bg-yellow-500 hover:bg-yellow-700 text-black border border-gray-300 rounded-md py-1 px-3" data-id="${emp.id}">
                                View Details
                            </button>`,
                        action: `
                            <div class="flex justify-center gap-3">
                                <button class="edit-user text-blue-500 hover:text-blue-700" title="Edit">
                                    <i class="fa-solid fa-pen-to-square text-xl"></i>
                                </button>
                                <button class="delete-user text-red-500 hover:text-red-700" title="Delete">
                                    <i class="fa-solid fa-trash text-xl"></i>
                                </button>
                            </div>`,
                    });
                });
                table.draw();
            }
        } catch (error) {
            console.error("Error loading table:", error);
            alert("Failed to load employee data.");
        }
    }

    async function fetchDepartments() {
        try {
            const response = await fetchDummy();
            departments = response.getDepartments.data || [];
        } catch (error) {
            console.error("Error fetching departments:", error);
        }
    }

    async function fetchManagers(departmentId) {
        try {
            const response = await fetchDummy();
            managers = response.getManagersByDept[departmentId]?.data || [];
        } catch (error) {
            console.error("Error fetching managers:", error);
        }
    }

    // ========================== ADD EMPLOYEE ===========================

    $(document).on("click", "#add-employee", async function () {
        $("#Employee-add-form").empty();
        $("#add-employee-Model").removeClass("hidden");
        await renderFormFields("#Employee-add-form");
    });

    $(document).on("click", "#close-add-employee-Model", function () {
        $("#add-employee-Model").addClass("hidden");
    });

    async function renderFormFields(id) {
        $(id).empty();
        try {
            const data = await $.getJSON("../data/dynamic_field_data.json");
            const fields = data.roleField || [];

            fields.forEach((field) => {
                const htmlField = createField(field);
                $(id).append(htmlField);
            });

            $(id).append(`
                <div id="department-section" class="col-span-2 hidden mb-4"></div>
                <div id="manager-section" class="col-span-2 hidden mb-4"></div>
                <div id="user-registration-section" class="grid grid-cols-2 gap-4 col-span-2 hidden"></div>
            `);
        } catch (error) {
            console.error("Error rendering form fields:", error);
        }
    }

    // Handle role change (for add form)
    $(document).on("change", "input[name='role']", async function () {
        const selectedRole = $(this).val();
        $("#department-section, #manager-section, #user-registration-section").addClass("hidden").empty();

        if (selectedRole === "MANAGER" || selectedRole === "EMPLOYEE") {
            await fetchDepartments();

            if (departments.length > 0) {
                const deptOptions = departments
                    .map((d) => `<option value="${d.id}">${d.name}</option>`)
                    .join("");
                $("#department-section")
                    .html(`
                    <label class="block mb-1">Select Department <span class="text-red-500">*</span></label>
                    <select id="department" name="departmentId" class="border border-gray-300 rounded-md p-2 w-full">
                        <option value="">--Select Department--</option>
                        ${deptOptions}
                    </select>
                `)
                    .removeClass("hidden");
            }
        }
    });

    // Department change event (load managers)
    $(document).on("change", "#department", async function () {
        const selectedDept = $(this).val();
        const selectedRole = $("input[name='role']:checked").val();
        $("#manager-section, #user-registration-section").addClass("hidden").empty();

        if (selectedRole === "EMPLOYEE" && selectedDept) {
            await fetchManagers(selectedDept);

            if (managers.length > 0) {
                const mgrOptions = managers
                    .map((m) => `<option value="${m.id}">${m.name}</option>`)
                    .join("");
                $("#manager-section")
                    .html(`
                    <label class="block mb-1">Select Manager <span class="text-red-500">*</span></label>
                    <select id="manager" name="managerId" class="border border-gray-300 rounded-md p-2 w-full">
                        <option value="">--Select Manager--</option>
                        ${mgrOptions}
                    </select>
                `)
                    .removeClass("hidden");
            }
        } else if (selectedRole === "MANAGER" && selectedDept) {
            showUserRegistrationFields();
        }
    });

    // Manager change
    $(document).on("change", "#manager", function () {
        if ($(this).val()) showUserRegistrationFields();
        else $("#user-registration-section").addClass("hidden").empty();
    });

    async function showUserRegistrationFields() {
        try {
            const allFields = await $.getJSON("../data/dynamic_field_data.json");
            const registrationFields = allFields.userRegistrationFields || [];
            $("#user-registration-section").removeClass("hidden").empty();

            registrationFields.forEach((field) => {
                const htmlField = createField(field);
                $("#user-registration-section").append(htmlField);
            });
        } catch (error) {
            console.error("Error loading registration fields:", error);
        }
    }

    // Submit Add Form
    $(document).on("submit", "#Employee-add-form", function (e) {
        e.preventDefault();
        alert("Employee added successfully! (Dummy mode)");
        $("#add-employee-Model").addClass("hidden");
        renderTableFields();
    });

    // ========================== EDIT EMPLOYEE ===========================

  $(document).on("click", ".edit-user", async function () {
    const rowData = table.row($(this).closest("tr")).data();

    // 🩵 FIX: Get clean role text (remove HTML tags)
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = rowData.role;
    const cleanRole = tempDiv.textContent.trim();

    console.log("Editing:", rowData, "Clean Role:", cleanRole , cleanRole === "EMPLOYEE");

    // Show modal
    $("#edit-employee-modal").removeClass("hidden");
    $("#edit-employee-form").empty();

    // Render base form fields dynamically
    await renderFormFields("#edit-employee-form");

    // Fetch departments and managers from JSON
    await fetchDepartments();
    if (cleanRole === "EMPLOYEE" && rowData.department_code) {
        await fetchManagers(rowData.department_code);
    }

    // ====== ROLE FIELD ======
    $("input[name='role']").prop("checked", false);
    let rolePlain = $("<div>").html(rowData.role).text().trim();
$(`input[name='role'][value='${rolePlain}']`).prop("checked", true);

    // ====== DEPARTMENT SECTION ======
    if (departments.length > 0) {
        let deptOptions = departments.map(d =>
            `<option value="${d.id}" ${d.name === rowData.department_name ? "selected" : ""}>${d.name}</option>`
        ).join("");

        $("#edit-employee-form").append(`
            <div class="col-span-2 mb-4">
                <label class="block mb-1 font-semibold">Department</label>
                <select id="edit-department" name="departmentId" class="border border-gray-300 rounded-md p-2 w-full">
                    <option value="">--Select Department--</option>
                    ${deptOptions}
                </select>
            </div>
        `);
    }

    // ====== MANAGER SECTION (only for employees) ======
    if (cleanRole === "EMPLOYEE" && managers.length > 0) {
        let mgrOptions = managers.map(m =>
            `<option value="${m.id}" ${m.name === rowData.manager_name ? "selected" : ""}>${m.name}</option>`
        ).join("");

        $("#edit-employee-form").append(`
            <div class="col-span-2 mb-4">
                <label class="block mb-1 font-semibold">Manager</label>
                <select id="edit-manager" name="managerId" class="border border-gray-300 rounded-md p-2 w-full">
                    <option value="">--Select Manager--</option>
                    ${mgrOptions}
                </select>
            </div>
        `);
    }

    // ====== ADD OTHER USER FIELDS ======
    const allFields = await $.getJSON("../data/dynamic_field_data.json");
    const registrationFields = allFields.userRegistrationFields || [];

    registrationFields.forEach(field => {
        const htmlField = createField(field);
        $("#edit-employee-form").append(htmlField);
    });

    // ====== PREFILL FORM VALUES ======
    Object.entries(rowData).forEach(([key, value]) => {
        const $field = $(`#edit-employee-form [name='${key}'], #edit-employee-form #${key}`);
        if ($field.length) {
            if ($field.is(":radio")) {
                $field.filter(`[value='${value}']`).prop("checked", true);
            } else {
                $field.val(value);
            }
        }
    });
});


    $(document).on("click", "#cancel-edit", function () {
        $("#edit-employee-modal").addClass("hidden");
    });

    $(document).on("submit", "#edit-employee-form", function (e) {
        e.preventDefault();
        alert("Employee updated successfully! (Dummy mode)");
        $("#edit-employee-modal").addClass("hidden");
        renderTableFields();
    });

    // ========================== DELETE EMPLOYEE ===========================

    let deleteEmployeeId = null;
    $(document).on("click", ".delete-user", function () {
        const rowData = table.row($(this).closest("tr")).data();
        deleteEmployeeId = rowData.email;
        $("#delete-confirm-modal").removeClass("hidden");
    });

    $(document).on("click", "#cancel-delete", function () {
        $("#delete-confirm-modal").addClass("hidden");
    });

    $(document).on("click", "#confirm-delete", function () {
        if (!deleteEmployeeId) return;
        alert(`Deleted employee: ${deleteEmployeeId} (Dummy mode)`);
        $("#delete-confirm-modal").addClass("hidden");
        renderTableFields();
    });

    // ========================== INIT ===========================
    renderTableFields();
});
