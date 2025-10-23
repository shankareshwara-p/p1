
// import { validateField } from "../utils/validateFieldUtil.js";
$(document).ready(function () {

 function renderProfile() {
    const employee = JSON.parse(sessionStorage.getItem("user")) || {};
    $(".profile-container").html(`
      <div class="space-y-4">
        <p><strong>Name:</strong> ${employee.name}</p>
        <p><strong>Email:</strong> ${employee.email}</p>
        <p><strong>Phone:</strong> ${employee.phone}</p>
        <p><strong>City:</strong> ${employee.city}</p>
        <p><strong>Country:</strong> ${employee.country}</p>
        <p><strong>Date of Birth:</strong> ${employee.dob}</p>
        <p><strong>Address:</strong> ${employee.address}</p>
        <p><strong>Gender:</strong> ${employee.gender}</p>

         <div class="flex space-x-4 mt-6">
          <button id="editProfile" class="bg-blue-600 text-white px-4 py-2 rounded">Edit</button>
    <button id="changePassword" class="bg-yellow-500 text-white px-4 py-2 rounded">Change Password</button>
        </div>
      </div>
    `);
  }
//-------------
    // function renderProfile() {
    //     const employee = JSON.parse(sessionStorage.getItem("user")) || {};
    //     $(".profile-container").html(`
    //   <div class="space-y-4">
    //     <p><strong>Name:</strong> ${employee.name}</p>
    //     <p><strong>Email:</strong> ${employee.email}</p>
    //     <p><strong>Phone:</strong> ${employee.phone}</p>
    //     <p><strong>City:</strong> ${employee.city}</p>
    //     <p><strong>Country:</strong> ${employee.country}</p>
    //     <p><strong>date of birth :</strong> ${employee.dob}</p>
    //     <p><strong>address:</strong> ${employee.address}</p>
    //     <p><strong>gender:</strong> ${employee.gender}</p>
    //     <div class="flex space-x-4 mt-6">
    //       <button id="editProfile" class="bg-blue-500 text-white px-4 py-2 rounded">Edit</button>
    //       <button id="changePassword" class="bg-yellow-500 text-white px-4 py-2 rounded">Change Password</button>
    //     </div>
    //   </div>
    // `);
    // }

    renderProfile();


    $(document).on("click", "#editProfile", function () {
        const employee = JSON.parse(sessionStorage.getItem("user")) || {};
        $(".profile-container").html(`
      <form id="editForm" class="space-y-4">
      <div>
        <label class="block mb-2 font-semibold" for="editName">Name <span class="text-red-500">*</span> :</label>
        <input type="text" id="editName" value="${employee.name}" class="w-full border p-2 rounded" required />
      </div>
      <div>
        <label class="block mb-2 font-semibold" for="editemail">Email:</label>
        <input type="email" id="editEmail" value="${employee.email}" class="w-full border p-2 rounded bg-gray-200" disabled />
        </div>
        <div>
        <label class="block mb-2 font-semibold" for="editPhone">phone <span class="text-red-500">*</span> :</label>
        <input type="text" id="editPhone" value="${employee.phone}" class="w-full border p-2 rounded" required />
        </div>
        <div>
        <label class="block mb-2 font-semibold" for="editCity">city <span class="text-red-500">*</span> :</label>
        <input type="text" id="editCity" value="${employee.city}" class="w-full border p-2 rounded" required />
        </div>
        <div>
        <label class="block mb-2 font-semibold" for="editCountry">country <span class="text-red-500">*</span> :</label>
        <input type="text" id="editCountry" value="${employee.country}" class="w-full border p-2 rounded" required />
        </div>
        <div>
        <label class="block mb-2 font-semibold" for="editDob">date of birth <span class="text-red-500">*</span> :</label>
        <input type="date" id="editDob" value="${employee.dob}" class="w-full border p-2 rounded" required />
        </div>
        <div>
        <label class="block mb-2 font-semibold" for="editAddress">address <span class="text-red-500">*</span> :</label>
        <input type="text" id="editAddress" value="${employee.address}" class="w-full border p-2 rounded" required />
        </div>
        <div>
        <label class="block mb-2 font-semibold" for="editGender">gender :</label>
        <input type="text" id="editGender" value="${employee.gender}" class="w-full border p-2 rounded bg-gray-200" disabled />
        </div>
        <div class="flex justify-end space-x-4 mt-4">
          <button type="button" id="cancelEdit" class="bg-gray-400 text-white px-4 py-2 rounded">Cancel</button>
          <button type="submit" class="bg-green-600 text-white px-4 py-2 rounded">Save</button>
        </div>
      </form>
    `);
    });


    $(document).on("click", "#cancelEdit", function () {
        renderProfile();
    });


    $(document).on("submit", "#editForm", function (e) {
        e.preventDefault();
         const employee = JSON.parse(sessionStorage.getItem("user")) || {};
        employee.name = $("#editName").val();
        employee.email = $("#editEmail").val();
        employee.department = $("#editDepartment").val();
        employee.designation = $("#editDesignation").val();

        $.toast({
            heading: "Success",
            text: "Profile updated successfully!",
            icon: "success",
            position: "top-right",
        });

        renderProfile();
    });


    $(document).on("click", "#changePassword", function () {
        $("#passwordModal").removeClass("hidden");
    });


    $("#cancelPassword").click(function () {
        $("#passwordModal").addClass("hidden");
        $("#passwordForm")[0].reset();
    });

    $('#passwordForm').on('input change', 'input', function () {
        const $input = $(this);
        validateField({ $input });
    });

    $("#passwordForm").submit(function (e) {
        e.preventDefault();
        const current = $("#currentPassword").val();
        const newPass = $("#newPassword").val();
        const confirm = $("#confirmPassword").val();


        const correctCurrentPassword = "12345";

        if (current !== correctCurrentPassword) {
            $.toast({
                heading: "Error",
                text: "Current password is incorrect!",
                icon: "error",
                position: "top-right",
            });
            return;
        }

        if (newPass !== confirm) {
            $.toast({
                heading: "Error",
                text: "New passwords do not match!",
                icon: "error",
                position: "top-right",
            });
            return;
        }

        $.toast({
            heading: "Success",
            text: "Password changed successfully!",
            icon: "success",
            position: "top-right",
        });

        $("#passwordModal").addClass("hidden");
        $("#passwordForm")[0].reset();
    });
});