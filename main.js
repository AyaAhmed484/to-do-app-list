
document.addEventListener("DOMContentLoaded", function () {

    let btn = document.querySelector("#submit");
    let taskInput = document.querySelector("#task");
    let currentlyEditing = null;

    btn.disabled = true;

    document.querySelector("#task").onkeyup = function () {
        if (taskInput.value.length > 5) {
            btn.disabled = false;
    } else {
            btn.disabled = true;
    }
}

    document.querySelector("form").onsubmit = function (e) {
        e.preventDefault();
        let task = taskInput.value.trim();
        console.log(task);
        
        if (currentlyEditing) {
        // حالة التعديل
            currentlyEditing.childNodes[0].textContent = task;
            currentlyEditing = null;
            // btn.textContent = "Add to List";
            return false;
        }
        else {

        let li = document.createElement("li");
        
        li.innerHTML = `
            <span class="task-text">${task}</span>
            <div class="icons">
            <button class="edit"><i class="fa-solid fa-pen"></i></button>
            <button class="delete"><i class="fa-solid fa-trash"></i></button>
            <button class="start"><i class="fa-solid fa-person-walking"></i></button>
            </div>
        `;
        console.log(li);
        

        document.querySelector("#notStarted").appendChild(li);

        taskInput.value = "";
        btn.disabled = true;

        return false;

    }

}


    document.querySelectorAll("#notStarted, #inProgress, #done").forEach(list => {
        list.addEventListener("click", function(e) {

            // منع التنفيذ المزدوج للأحداث
            e.stopPropagation();

    // Event Delegation تفويض الاحداث 
    // طريقة حذف العناصر التي تم اضافتها ديناميكيا
    // e.target.classList.contains("fa-trash"): يتحقق إذا كان العنصر المضغوط عليه مباشرة هو أيقونة سلة المهملات (العنصر <i>).

    // e.target.parentElement.classList.contains("delete"): يتحقق إذا كان العنصر المضغوط عليه هو الزر الذي يحتوي على أيقونة السلة (العنصر <button>).

        if (e.target.classList.contains("fa-trash") || e.target.parentElement.classList.contains("delete")) {
            let deleteBtn = e.target.classList.contains("fa-trash") ? 
                e.target.parentElement : e.target;
                // delete the nearest parent to the button of delete 
                // يحذف اقرب اب للزرار بتاع الحذف اللي هو li  
            deleteBtn.closest("li").remove();
            return;
        }


    // code edit..

        else if (e.target.classList.contains("fa-pen") || e.target.parentElement.classList.contains("edit")) {
            // تحديد زر التعديل
        let editBtn = e.target.classList.contains("fa-pen") ? 
            e.target.parentElement : e.target;
            // الوصول إلى عنصر المهمة (li)
            let taskItem = editBtn.closest("li");
            // الحصول على نص المهمة الحالي (بدون الأزرار)
            // let taskText = taskItem.childNodes[0].textContent.trim();
            let taskText = taskItem.querySelector(".task-text").textContent;

            taskInput.value = taskText;

            // حفظ العنصر الذي يتم تعديله في متغير عام
            currentlyEditing = taskItem;
            // btn.textContent = "Update..";
            taskInput.focus();
            taskItem.remove();      
            return; 
        }



    // code start the task and done it!.

        else if (e.target.classList.contains("fa-person-walking") || e.target.parentElement.classList.contains("start")
                    || e.target.classList.contains("start") ||  e.target.classList.contains("fa-check") ||
                        e.target.classList.contains("fa-star")) {

            let startBtn = e.target.classList.contains("fa-person-walking") || 
                            e.target.classList.contains("fa-check") ||
                            e.target.classList.contains("fa-star") ? 
                            e.target.parentElement : e.target;


                    let taskItem = startBtn.closest("li");
                    let currentList = taskItem.parentElement.id;
                        
                    if (currentList === "notStarted") {
    
                    setTimeout(() => {
                        document.querySelector("#inProgress").appendChild(taskItem);
                        startBtn.innerHTML = `<i class="fa-solid fa-check"></i>`;
                        // document.querySelector("li").style.display = "none";
                    }, 300);
                    }  // end notStarted

                    else if (currentList === "inProgress") {
                        document.querySelector("#done").appendChild(taskItem);
                        startBtn.innerHTML =`<i class="fa-solid fa-star"></i>`;
                        // document.querySelector("#notStarted").taskItem.style.display = "none";

            //     // إضافة تأثير توهج قبل الحذف
            // taskItem.style.transition = "all 0.5s";
            // taskItem.style.opacity = "0.5";
    
        // // الحذف بعد انتهاء التأثير
            setTimeout(() => {
                Confetti();
            }, 500);
                    return false;
                // end inprogress
                    }

                    return;

        };  // end else if => startBtn


        // ممكن نحط او نشيل الدالة دي عادي مش هتاثر الايقونات مش هتظهر برده ولكن ضفتها للضمان عدم الظهور 
        // document.querySelectorAll("#notStarted, #inProgress, #done").forEach(list => {
        //     list.addEventListener("DOMNodeInserted", function(e) {
        //         if (e.target.nodeName === "LI") {
        //             const parentId = e.target.parentElement.id;
        //             const editBtn = e.target.querySelector(".edit");
        //             const deleteBtn = e.target.querySelector(".delete");
            
        //         if (parentId !== "notStarted" && editBtn && deleteBtn) {
        //             editBtn.remove();
        //             deleteBtn.remove();
        //         }
        //         }
        //     });
        // });
        


// end the function(e)
    })  

    // end the method forEach 
});

    // start function animation
        function Confetti () {
            const duration = 15 * 1000,
            animationEnd = Date.now() + duration,
            defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);

  // since particles fall down, start a bit higher than random
        confetti(
            Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            })
        );
        confetti(
            Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            })
        );
    }, 250);
}    
    // end function animation

// end the all function 
});