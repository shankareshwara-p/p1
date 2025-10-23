$(document).ready(function () {
    let departments = [];

    // Initialize DataTable
    const table = $("#departments-list").DataTable({
        data: [],
        columns: [
            { title: "Department Name", data: "name" },
            { title: "Department Code", data: "code" },
            { title: "Action", data: "action" },
        ],
    });

    // ========================== FETCH FUNCTIONS ===========================
    async function fetchDummyDepartments() {
        const response = await $.getJSON("../data/dummy_data.json");
        return response;
    }

    async function renderTable() {
        try {
            const response = await fetchDummyDepartments();
            departments = response.getDepartments?.data || [];

            table.clear();
            departments.forEach((dept) => {
                table.row.add({
                    name: dept.name || "N/A",
                    code: dept.code || "N/A",
                    action: `
                        <div class="flex justify-center gap-3">
                            <button class="edit-department text-blue-500 hover:text-blue-700" data-id="${dept.id}" title="Edit">
                                <i class="fa-solid fa-pen-to-square text-xl"></i>
                            </button>
                            <button class="delete-department text-red-500 hover:text-red-700" data-id="${dept.id}" title="Delete">
                                <i class="fa-solid fa-trash text-xl"></i>
                            </button>
                        </div>
                    `,
                });
            });
            table.draw();
        } catch (error) {
            console.error("Error loading departments:", error);
            alert("Failed to load department data.");
        }
    }


async function renderDepartmentFields(containerId, deptData = {}) {
    try {
        const data = await $.getJSON("../data/dynamic_field_data.json");
        const fields = data.departmentFields || [];

        $(containerId).empty();

        fields.forEach(field => {
            const value = deptData[field.name] || "";
            const requiredAttr = field.required ? "required" : "";
            const html = `
                <div>
                    <label class="block mb-1 font-semibold">${field.label}</label>
                    <input type="${field.type}" name="${field.name}" value="${value}"
                        class="border border-gray-300 rounded-md p-2 w-full" ${requiredAttr}/>
                </div>
            `;
            $(containerId).append(html);
        });
    } catch (err) {
        console.error("Error rendering department fields:", err);
    }
}

// ================== OPEN ADD MODAL ==================
$(document).on("click", "#add-department", async function () {
    await renderDepartmentFields("#department-add-fields");
    $("#add-department-modal").removeClass("hidden");
});

// ================== OPEN EDIT MODAL ==================
$(document).on("click", ".edit-department", async function () {
    const deptId = $(this).data("id");
    const dept = departments.find(d => d.id === deptId);
    if (!dept) return;

    $("#edit-department-id").val(dept.id);
    await renderDepartmentFields("#department-edit-fields", dept);
    $("#edit-department-modal").removeClass("hidden");
});












    // // ========================== ADD DEPARTMENT ===========================
    // $(document).on("click", "#add-department", function () {
    //     $("#department-add-form")[0].reset();
    //     $("#add-department-modal").removeClass("hidden");
    // });

    // $(document).on("click", "#close-add-department-modal, #cancel-add-department", function () {
    //     $("#add-department-modal").addClass("hidden");
    // });

    // $(document).on("submit", "#department-add-form", function (e) {
    //     e.preventDefault();
    //     const newDept = {
    //         id: Date.now(), // dummy id
    //         name: $("#department-name").val(),
    //         code: $("#department-code").val() || "N/A", // department code field
    //     };
    //     departments.push(newDept);
    //     alert("Department added successfully! (Dummy mode)");
    //     $("#add-department-modal").addClass("hidden");
    //     renderTable();
    // });

    // // ========================== EDIT DEPARTMENT ===========================
    // $(document).on("click", ".edit-department", function () {
    //     const deptId = $(this).data("id");
    //     const dept = departments.find((d) => d.id === deptId);
    //     if (!dept) return;

    //     $("#edit-department-id").val(dept.id);
    //     $("#edit-department-name").val(dept.name);
    //     $("#edit-department-code").val(dept.code); // prefill department code

    //     $("#edit-department-modal").removeClass("hidden");
    // });

    // $(document).on("click", "#cancel-edit-department", function () {
    //     $("#edit-department-modal").addClass("hidden");
    // });

    // $(document).on("submit", "#edit-department-form", function (e) {
    //     e.preventDefault();
    //     const deptId = parseInt($("#edit-department-id").val());
    //     const deptIndex = departments.findIndex((d) => d.id === deptId);
    //     if (deptIndex !== -1) {
    //         departments[deptIndex].name = $("#edit-department-name").val();
    //         departments[deptIndex].code = $("#edit-department-code").val(); // update department code
    //         alert("Department updated successfully! (Dummy mode)");
    //     }
    //     $("#edit-department-modal").addClass("hidden");
    //     renderTable();
    // });

    // ========================== DELETE DEPARTMENT ===========================
    let deleteDeptId = null;
    $(document).on("click", ".delete-department", function () {
        deleteDeptId = $(this).data("id");
        $("#delete-department-modal").removeClass("hidden");
    });

    $(document).on("click", "#cancel-delete-department", function () {
        $("#delete-department-modal").addClass("hidden");
        deleteDeptId = null;
    });

    $(document).on("click", "#confirm-delete-department", function () {
        if (deleteDeptId != null) {
            departments = departments.filter((d) => d.id !== deleteDeptId);
            alert("Department deleted successfully! (Dummy mode)");
            deleteDeptId = null;
            $("#delete-department-modal").addClass("hidden");
            renderTable();
        }
    });

    // ========================== INIT ===========================
    renderTable();
});
