$(document).ready(function () {
    let leaveTypes = [
         { id: 1, name: "Casual Leave" },
    { id: 2, name: "Sick Leave" },
    { id: 3, name: "Earned Leave" },
    { id: 4, name: "Maternity Leave" },
    { id: 5, name: "Paternity Leave" },
    { id: 6, name: "Compensatory Off" },
    { id: 7, name: "Bereavement Leave" },
    ];

    // Initialize DataTable
    const table = $("#leave-types-list").DataTable({
        data: [],
        columns: [
            { title: "Leave Type Name", data: "name" },
            {
                title: "Action",
                data: "action",
            },
        ],
    });

    // ========================== FETCH / RENDER ==========================
    async function renderTable() {
        table.clear();
        leaveTypes.forEach(type => {
            table.row.add({
                name: type.name || "N/A",
                action: `
                    <div class="flex justify-center gap-3">
                        <button class="edit-leave-type text-blue-500 hover:text-blue-700" data-id="${type.id}" title="Edit">
                            <i class="fa-solid fa-pen-to-square text-xl"></i>
                        </button>
                        <button class="delete-leave-type text-red-500 hover:text-red-700" data-id="${type.id}" title="Delete">
                            <i class="fa-solid fa-trash text-xl"></i>
                        </button>
                    </div>
                `,
            });
        });
        table.draw();
    }

    // ========================== RENDER FIELDS DYNAMICALLY ==========================
    async function renderLeaveTypeFields(containerId, leaveType = {}) {
        $(containerId).empty();
        const value = leaveType.name || "";
        const html = `
            <div>
                <label class="block mb-1 font-semibold">Leave Type Name</label>
                <input type="text" name="name" value="${value}" class="border border-gray-300 rounded-md p-2 w-full" required/>
            </div>
        `;
        $(containerId).append(html);
    }

    // ========================== ADD LEAVE TYPE ==========================
    $(document).on("click", "#add-leave-type", async function () {
        await renderLeaveTypeFields("#leave-type-add-fields");
        $("#add-leave-type-modal").removeClass("hidden");
    });

    $(document).on("click", "#close-add-leave-type-modal, #cancel-add-leave-type", function () {
        $("#add-leave-type-modal").addClass("hidden");
    });

    $(document).on("submit", "#leave-type-add-form", function (e) {
        e.preventDefault();
        const newType = {
            id: Date.now(), // dummy id
            name: $("#leave-type-add-fields input[name='name']").val(),
        };
        leaveTypes.push(newType);
        alert("Leave type added successfully! (Dummy mode)");
        $("#add-leave-type-modal").addClass("hidden");
        renderTable();
    });

    // ========================== EDIT LEAVE TYPE ==========================
    $(document).on("click", ".edit-leave-type", async function () {
        const id = $(this).data("id");
        const leaveType = leaveTypes.find(l => l.id === id);
        if (!leaveType) return;

        $("#edit-leave-type-id").val(leaveType.id);
        await renderLeaveTypeFields("#leave-type-edit-fields", leaveType);
        $("#edit-leave-type-modal").removeClass("hidden");
    });

    $(document).on("click", "#cancel-edit-leave-type", function () {
        $("#edit-leave-type-modal").addClass("hidden");
    });

    $(document).on("submit", "#edit-leave-type-form", function (e) {
        e.preventDefault();
        const id = parseInt($("#edit-leave-type-id").val());
        const index = leaveTypes.findIndex(l => l.id === id);
        if (index !== -1) {
            leaveTypes[index].name = $("#leave-type-edit-fields input[name='name']").val();
            alert("Leave type updated successfully! (Dummy mode)");
        }
        $("#edit-leave-type-modal").addClass("hidden");
        renderTable();
    });

    // ========================== DELETE LEAVE TYPE ==========================
    let deleteLeaveTypeId = null;
    $(document).on("click", ".delete-leave-type", function () {
        deleteLeaveTypeId = $(this).data("id");
        $("#delete-leave-type-modal").removeClass("hidden");
    });

    $(document).on("click", "#cancel-delete-leave-type", function () {
        $("#delete-leave-type-modal").addClass("hidden");
        deleteLeaveTypeId = null;
    });

    $(document).on("click", "#confirm-delete-leave-type", function () {
        if (deleteLeaveTypeId != null) {
            leaveTypes = leaveTypes.filter(l => l.id !== deleteLeaveTypeId);
            alert("Leave type deleted successfully! (Dummy mode)");
            deleteLeaveTypeId = null;
            $("#delete-leave-type-modal").addClass("hidden");
            renderTable();
        }
    });

    // ========================== INIT ==========================
    renderTable();
});
