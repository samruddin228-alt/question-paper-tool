function generate() {
    
    let school = document.getElementById("school").value;
    let exam = document.getElementById("exam").value;
    let subject = document.getElementById("subject").value;
    let time = document.getElementById("time").value;
    let marks = document.getElementById("marks").value;
    
    let qA = document.getElementById("questions").value.split("\n");
    let qB = document.getElementById("questionsB").value.split("\n");
    
    let logoInput = document.getElementById("logo").files[0];
    
    let reader = new FileReader();
    
    reader.onload = function(e) {
        
        let logo = e.target.result;
        
        let output = `
            <img src="${logo}">
            <h2>${school}</h2>
            <h3>${exam}</h3>

            <div class="top">
                <span><b>Subject:</b> ${subject}</span>
                <span><b>Time:</b> ${time}</span>
            </div>

            <div class="top">
                <span></span>
                <span><b>Max Marks:</b> ${marks}</span>
            </div>

            <hr>

            <h4>Instructions:</h4>
            <p>1. All questions are compulsory.</p>
            <p>2. Read carefully.</p>

            <hr>

            <h3>Section A</h3>
        `;
        
        qA.forEach((q, i) => {
            if (q.trim() !== "")
                output += `<p>${i + 1}. ${q}</p>`;
        });
        
        output += `<h3>Section B</h3>`;
        
        qB.forEach((q, i) => {
            if (q.trim() !== "")
                output += `<p>${i + 1}. ${q}</p>`;
        });
        
        document.getElementById("output").innerHTML = output;
    };
    
    if (logoInput) {
        reader.readAsDataURL(logoInput);
    } else {
        reader.onload({ target: { result: "" } });
    }
}


// PDF DOWNLOAD
function downloadPDF() {
    let element = document.getElementById("output");
    html2pdf().from(element).save("question-paper.pdf");
}


// PRINT
function printPaper() {
    let content = document.getElementById("output").innerHTML;
    let win = window.open('', '', 'height=700,width=700');
    win.document.write(content);
    win.document.close();
    win.print();
}