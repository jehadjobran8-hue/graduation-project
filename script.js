// --- 1. دالة حفظ البيانات ---
function saveData() {
    const nameInput = document.getElementById('projName');
    const descInput = document.getElementById('projDesc');

    if (!nameInput || !descInput) return;

    const name = nameInput.value.trim();
    const desc = descInput.value.trim();

    if (name === "" || desc === "") {
        alert("يرجى إكمال البيانات أولاً");
        return;
    }

    let projects = JSON.parse(localStorage.getItem('corpData')) || [];
    
    projects.push({
        name: name,
        desc: desc,
        date: new Date().toLocaleDateString('ar-YE')
    });

    localStorage.setItem('corpData', JSON.stringify(projects));
    alert("تم الحفظ بنجاح!");
    window.location.href = "gallery.html";
}

// --- 2. دالة عرض البيانات (المعرض) ---
function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    let projects = JSON.parse(localStorage.getItem('corpData')) || [];

    if (projects.length === 0) {
        grid.innerHTML = "<p style='grid-column:1/-1; text-align:center;'>لا توجد مشاريع مضافة.</p>";
        return;
    }

    let htmlContent = "";
    projects.forEach((item, index) => {
        // استخدمنا طريقة الجمع (+) هنا لأنها أضمن في عدم حدوث أخطاء الأقواس
        htmlContent += '<div class="project-card" style="background:white; padding:20px; border-radius:12px; border-top:5px solid #4f46e5; margin-bottom:20px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">';
        htmlContent += '<h3 style="color:#4f46e5; margin-top:0;">' + item.name + '</h3>';
        htmlContent += '<p style="color:#444;">' + item.desc + '</p>';
        htmlContent += '<small style="color:#888;">📅 ' + item.date + '</small>';
        htmlContent += '<hr style="border:0; border-top:1px solid #eee; margin:15px 0;">';
        htmlContent += '<button onclick="deleteProject(' + index + ')" style="background:#fee2e2; color:#ef4444; border:none; padding:8px; border-radius:5px; cursor:pointer; width:100%; font-weight:bold;">حذف المشروع</button>';
        htmlContent += '</div>';
    });

    grid.innerHTML = htmlContent;
}

// --- 3. دالة الحذف ---
function deleteProject(index) {
    if (confirm("هل أنتِ متأكدة من الحذف؟")) {
        let projects = JSON.parse(localStorage.getItem('corpData')) || [];
        projects.splice(index, 1);
        localStorage.setItem('corpData', JSON.stringify(projects));
        renderProjects();
    }
}