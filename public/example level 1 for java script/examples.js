// Function to generate an example block
function generateExample(code) {
    return `
        <div class="example">
            <div class="code">
                <pre>${code}</pre>
            </div>
            <button class="btn-primary" onclick="location.href='comp.html';">Go to Compiler</button>
        </div>
    `;
}

// Example Data
const examples = [
    `document.getElementById("demo").innerHTML = "Hello JavaScript";`,
    `document.getElementById("demo").style.fontSize = "35px";`,
    `document.getElementById("demo").style.display = "none";`,
    `document.getElementById("demo").style.display = "block";`,
    `
    <script>
        document.getElementById("demo").innerHTML = "My First JavaScript";
    </script>`,
    `
    <!DOCTYPE html>
    <html>
    <head>
        <script>
            function myFunction() {
                document.getElementById("demo").innerHTML = "Paragraph changed.";
            }
        </script>
    </head>
    <body>
        <h2>Demo JavaScript in Head</h2>
        <p id="demo">A Paragraph</p>
        <button type="button" onclick="myFunction()">Try it</button>
    </body>
    </html>
    `,
    `
    <!DOCTYPE html>
    <html>
    <body>
        <h2>Demo JavaScript in Body</h2>
        <p id="demo">A Paragraph</p>
        <button type="button" onclick="myFunction()">Try it</button>
        <script>
            function myFunction() {
                document.getElementById("demo").innerHTML = "Paragraph changed.";
            }
        </script>
    </body>
    </html>
    `,
    `
    function myFunction() {
        document.getElementById("demo1").innerHTML = "Hello Dolly!";
        document.getElementById("demo2").innerHTML = "How are you?";
    }
    `,
    `<script src="myScript.js"></script>`,
    `
    <!DOCTYPE html>
    <html>
    <body>
        <h1>My First Paragraph</h1>
        <p>A Paragraph</p>
        <script>
            document.write(5 + 6);
        </script>
    </body>
    </html>
    `,
    `
    <!DOCTYPE html>
    <html>
    <body>
        <h1>My First Paragraph</h1>
        <p>A Paragraph</p>
        <button type="button" onclick="document.write(5 + 6)">Try it</button>
    </body>
    </html>
    `,
    `
    <!DOCTYPE html>
    <html>
    <body>
        <h1>My First Paragraph</h1>
        <p>A Paragraph</p>
        <script>
            window.alert(5 + 6);
        </script>
    </body>
    </html>
    `,
    `
    <!DOCTYPE html>
    <html>
    <body>
        <h1>My First Paragraph</h1>
        <p>A Paragraph</p>
        <script>
            console.log(5 + 6);
        </script>
    </body>
    </html>
    `,
    `
    <!DOCTYPE html>
    <html>
    <body>
        <button onclick="window.print()">Print this page</button>
    </body>
    </html>
    `,
    `
    let x, y, z;   // Statement 1
    x = 5;         // Statement 2
    y = 6;         // Statement 3
    z = x + y;     // Statement 4
    `,
    `document.getElementById("demo").innerHTML = "Hello Dolly.";`,
    `
    let a, b, c;   // Declare 3 variables
    a = 5;         // Assign the value 5 to a
    b = 6;         // Assign the value 6 to b
    c = a + b;     // Assign the sum of a and b to c
    `,
    `a = 5; b = 6; c = a + b;`,
    `
    let person = "Hege";
    let person = "Hege";
    let x = y + z;
    `,

    `
    var x = 5;
    var y = 6;
    var z = x + y;
    `,
    `
    const price1 = 5;
    const price2 = 6;
    let total = price1 + price2;
    `,
    `
    let $ = "Hello World";
    let $$$ = 2;
    let $myMoney = 5;
    `,
    `
    let _lastName = "Johnson";
    let _x = 2;
    let _100 = 5;
    `,
];


// Load examples dynamically
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("examples-container");
    examples.forEach(code => {
        container.innerHTML += generateExample(code);
    });
});
