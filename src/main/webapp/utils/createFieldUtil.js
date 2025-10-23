 function createField(field) {

    try {

        const title = field.title || '';
        const id = field.id || '';
        const inputType = field.inputType || '';
        const mandatory = field.mandatory ? `<span class="text-red-500">*</span>` : '';
        const enable = field.enable !== false;
        const charLength = field.max || 0;
        const placeholder = field.placeHolder || '';
        const options = field.options || [];
        switch (inputType) {
            case 'text':
            case 'email':
            case 'password':
            case 'confirm-password':
            case 'textarea':
            case 'number':
                return $(`
                    <div class="mb-4">
                    <label for="${id}" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">${title} ${mandatory}</label>
                    <input title="${title}" type="${inputType}"
                    name="${id}" id="${id}" placeholder="${placeholder} " "${charLength !== 0 ? `max = ${charLength}` : ""} "
                    class="bg-gray-50 border text-gray-900 rounded-md py-2 w-full outline-none px-2"
                    ${field.mandatory ? 'required' : ''} ${!enable ? 'disabled' : ''}>
                    <p id = "warning" class = "text-red-500"></p>
                    </div>
                    `);

            // case 'number':

            //     return $(`
            //             <div class="mb-4">
            //                 <label for="${id}" class="block mb-2 text-sm font-medium text-gray-900">${title}</label>
            //                 <input title="${title}" type="number" name="${id}" id="${id}"
            //                 placeholder="${numberPlaceholder}" class="bg-gray-50 border text-gray-900 rounded-md py-2 w-full" required>
            //                 <p id = "warning" class = "text-red-500"><p>
            //             </div>
            //         `);

            case 'date':
                return $(`
                    <div class="mb-4">
                    <label for="${id}" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">${title} ${mandatory}</label>
                    <input title="${title}" type="${inputType}"
                    name="${id}" id="${id}" placeholder="${placeholder} " maxlength = "${charLength !== 0 ? charLength : 4000}"
                    class="bg-gray-50 border text-gray-900 rounded-md py-2 w-full outline-none px-2"
                    ${field.mandatory ? 'required' : ''} ${!enable ? 'disabled' : ''}>
                    <p id = "warning" class = "text-red-500"></p>
                    </div>
                    `);
            case 'select':
                const optionsHtml = options.map((option) =>
                    `<option value="${option.value}">${option.text}</option>`).join('');
                return $(`
                        <div class="mb-4">
                            <label for="${id}" class="block mb-2 text-sm font-medium text-gray-900">${title}</label>
                            <select id="${id}" name="${id}" type = "select" class="block w-full text-gray-900 border rounded-md">
                            <option value="">Select</option>
                            ${optionsHtml}
                            </select>
                            <p id = "warning" class = "text-red-500"></p>
                        </div>
                `);
            case 'multiSelect':
                // const options = field.options || [];
                console.log("hello")
                const optionHtml = options.map((option) =>
                    `<option value="${option.value}">${option.text}</option>`).join('');
                return $(`
                        <div class="mb-4">
                            <label for="${id}" class="block mb-2 text-sm font-medium text-gray-900">${title}</label>
                            <select id="${id}" name="${id}" type = "select" class="block w-full text-gray-900 border rounded-md" multiple>
                           
                            ${optionHtml}
                            </select>
                            <p id = "warning" class = "text-red-500"></p>
                        </div>
                `);
            case 'tocken':
                return $(`
          <div class="mb-4">
            <label for="${id}" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">${title} ${mandatory}</label>
            <input title="${title}" type="text"
              name="${id}" id="${id}" maxlength = "${charLength !== 0 ? charLength : 4000} placeholder = '${placeholder}'"
              class="bg-gray-50 border text-gray-900 rounded-md py-2 w-full outline-none px-2"
             ${!enable ? 'disabled' : ''}>
            <p id = "warning" class = "text-red-500"></p>
          </div>
        `);


            case 'radio':
                const optionss = field.options || [];
                const html = optionss.map((option) =>
                    `
                 <div class=" flex gap-2 mx-2">
    
                <input type="radio" name=${id} id=${option.value} value="${option.value}" ${field.mandatory ? 'required' : ''} ${!enable ? 'disabled' : ''}     >

                 <label for="${id}" class="block mb-2 text-sm font-medium text-gray-900">${option.text}</label>
                            <p id = "warning" class = "text-red-500"></p>
                        </div>
                 `).join('');
                return $(`
                    <div class="mb-4">
                    <label for="${id}" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">${title} ${mandatory}</label>
                    <div class = 'flex'>
                        ${html}
                    </div>
                    </div>
                `);
            case 'submit':
                return $(`
                    <div class = "flex">
                    <button type = ${inputType} title="${title}"  class="w-full text-black bg-primary-600 hover:bg-primary-700 border border-gray-300 rounded-md bg-orange-400 py-2 submit">${title}</button>
                    <button type = "button" title = "cancel"  class="w-full text-black bg-primary-600 hover:bg-primary-700 border border-gray-300 rounded-md bg-red-400 py-2 cancel hidden">cancel</button>
                    </div>
                    `);
        }
    }
    catch (e) {
        console.log(e);
    }
};

// export function editForm(obj) {

//     try {

//         const fields = obj.fields || '';
//         const store = obj.store || '';
//         const tocken = obj.tocken || ''
//         fields.forEach((field) => {
//             if (field.inputType === 'tocken') {
//                 store[field.id].split(',').forEach((value) => {
//                     tocken.tokenizer('push', value);

//                 });
//             }
//             else if (field.inputType === 'multiSelect') {
//                 console.log(store[field.id].split(','))
//                 $(`#${field.id}`).val(store[field.id].split(',')).trigger(('change'));
//             }
//             else if (field.inputType === 'radio') {
//                 console.log(store[field.id]);
//                 $(`input[type = "radio"][value = ${store[field.id]}]`).prop(
//                     "checked",
//                     true
//                 ).trigger('change');
//             }
//             else {
//                 $(`#${field.id}`).val(store[field.id]);

//             }
//         });

//     }
//     catch (e) {
//         console.log(e);
//     }
// };






