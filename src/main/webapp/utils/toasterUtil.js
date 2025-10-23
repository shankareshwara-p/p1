// export function toast(obj) {
//     try {
//         const heading = obj.heading || undefined;
//         const text = obj.text || undefined;
//         const icon = obj.icon;
//         const func = obj.funct;

//         $.toast({
//             heading: heading,
//             text: text,
//             position: 'top-right',
//             stack: false,
//             icon: icon,
//             textAlign: 'center',
//             width: '300px',
//             afterShown: func,
//         });
//     }
//     catch (e) {
//         console.log(e);
//     }
// }

function showToast(obj) {
    const heading = obj.heading || undefined;
    const text = obj.text || undefined;
    const icon = obj.icon;
        $.toast({
            heading,
            text,
            position: "top-right",
            stack: false,
            icon,
            textAlign: 'center'
        });
    }