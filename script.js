const display =
    document.getElementById("display");

const buttons =
    document.querySelectorAll(
        ".buttons button"
    );


let expression = "";


/* =========================
   UPDATE DISPLAY
========================= */

function updateDisplay() {

    display.value =
        expression || "0";

}


/* =========================
   CLEAR
========================= */

function clearCalculator() {

    expression = "";

    updateDisplay();

}


/* =========================
   DELETE
========================= */

function deleteLast() {

    expression =
        expression.slice(0, -1);

    updateDisplay();

}


/* =========================
   ADD VALUE
========================= */

function appendValue(value) {

    const operators = [
        "+",
        "-",
        "*",
        "/",
        "%"
    ];


    /* Operators */

    if (operators.includes(value)) {

        if (!expression) {

            if (value === "-") {

                expression = "-";

            }

            updateDisplay();

            return;

        }


        const lastCharacter =
            expression.at(-1);


        if (
            operators.includes(
                lastCharacter
            )
        ) {

            expression =
                expression.slice(0, -1) +
                value;

        }

        else {

            expression += value;

        }


        updateDisplay();

        return;

    }


    /* Decimal */

    if (value === ".") {

        const currentNumber =
            expression
                .split(/[+\-*/%]/)
                .at(-1);


        if (
            currentNumber.includes(".")
        ) {

            return;

        }


        if (!currentNumber) {

            expression += "0";

        }

    }


    expression += value;

    updateDisplay();

}


/* =========================
   CALCULATE
========================= */

function calculate() {

    if (!expression) {

        return;

    }


    /*
        Keep only characters
        that are valid calculator
        characters.
    */

    const safeExpression =
        expression.replace(
            /[^0-9+\-*/%.]/g,
            ""
        );


    try {

        const result =
            Function(
                `"use strict";
                return (${safeExpression})`
            )();


        if (!Number.isFinite(result)) {

            throw new Error(
                "Invalid result"
            );

        }


        expression =
            String(
                Number(
                    result.toFixed(10)
                )
            );


        updateDisplay();

    }

    catch {

        display.value = "Error";

        expression = "";

    }

}


/* =========================
   BUTTON EVENTS
========================= */

buttons.forEach((button) => {

    button.addEventListener(
        "click",
        () => {

            const value =
                button.dataset.value;

            const action =
                button.dataset.action;


            if (
                value !== undefined
            ) {

                appendValue(value);

            }


            if (
                action === "clear"
            ) {

                clearCalculator();

            }


            if (
                action === "delete"
            ) {

                deleteLast();

            }


            if (
                action === "calculate"
            ) {

                calculate();

            }

        }
    );

});


/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener(
    "keydown",
    (event) => {

        const key =
            event.key;


        /* Numbers / decimal */

        if (
            /^[0-9.]$/.test(key)
        ) {

            appendValue(key);

            return;

        }


        /* Operators */

        if (
            [
                "+",
                "-",
                "*",
                "/",
                "%"
            ].includes(key)
        ) {

            appendValue(key);

            return;

        }


        /* Calculate */

        if (
            key === "Enter" ||
            key === "="
        ) {

            event.preventDefault();

            calculate();

            return;

        }


        /* Delete */

        if (
            key === "Backspace"
        ) {

            deleteLast();

            return;

        }


        /* Clear */

        if (
            key === "Escape"
        ) {

            clearCalculator();

        }

    }
);


/* Initial display */

updateDisplay();