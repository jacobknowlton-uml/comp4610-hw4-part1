/*
File: script.js
GUI Assignment: Using the jQuery Plugin/UI with Your Dynamic Table - HW4
Jacob Knowlton, UMass Lowell Computer Science, jacob_knowlton@student.uml.edu
June 15, 2026
Validates form and creates multiplication table.
Sources:
https://jquery.com/
https://jqueryvalidation.org/
*/

$(document).ready(function() {

  // Checks if value is a positive/negative whole number.
  $.validator.addMethod("wholeNumber", function(value, element) {
    return this.optional(element) || /^-?\d+$/.test(value);
  }, "Enter a whole number.");

  // Checks if minimum is not larger than its maximum.
  $.validator.addMethod("lessThanOrEqual", function(value, element, otherField) {
    var otherValue = $(otherField).val();

    if (this.optional(element) || otherValue === "" ||
        isNaN(Number(otherValue))) {
      return true;
    }

    return Number(value) <= Number(otherValue);
  }, "The minimum cannot be larger than the maximum.");

  // Checks if maximum is not smaller than minimum.
  $.validator.addMethod("greaterThanOrEqual", function(value, element, otherField) {
    var otherValue = $(otherField).val();

    if (this.optional(element) || otherValue === "" ||
        isNaN(Number(otherValue))) {
      return true;
    }

    return Number(value) >= Number(otherValue);
  }, "The maximum cannot be smaller than the minimum.");

  // Uses validation plugin on the form.
  $("#tableForm").validate({
    rules: {
      minCol: {
        required: true,
        number: true,
        wholeNumber: true,
        range: [-50, 50],
        lessThanOrEqual: "#maxCol"
      },
      maxCol: {
        required: true,
        number: true,
        wholeNumber: true,
        range: [-50, 50],
        greaterThanOrEqual: "#minCol"
      },
      minRow: {
        required: true,
        number: true,
        wholeNumber: true,
        range: [-50, 50],
        lessThanOrEqual: "#maxRow"
      },
      maxRow: {
        required: true,
        number: true,
        wholeNumber: true,
        range: [-50, 50],
        greaterThanOrEqual: "#minRow"
      }
    },

    messages: {
      minCol: {
        required: "Enter a minimum column value.",
        number: "The column value must be a number.",
        wholeNumber: "Use a whole number with no decimals.",
        range: "Enter number between -50 to 50.",
        lessThanOrEqual: "Minimum column must be less than or equal to maximum column value."
      },
      maxCol: {
        required: "Enter a maximum column value.",
        number: "The column value must be a number.",
        wholeNumber: "Use a whole number with no decimals.",
        range: "Enter number between -50 to 50.",
        greaterThanOrEqual: "Maximum column must be greater than or equal to minimum column value."
      },
      minRow: {
        required: "Enter a minimum row value.",
        number: "The row value must be a number.",
        wholeNumber: "Use a whole number with no decimals.",
        range: "Enter number between -50 to 50.",
        lessThanOrEqual: "Minimum row must be less than or equal to maximum row value."
      },
      maxRow: {
        required: "Enter a maximum row value.",
        number: "The row value must be a number.",
        wholeNumber: "Use a whole number with no decimals.",
        range: "Enter number between -50 to 50.",
        greaterThanOrEqual: "Maximum row must be greater than or equal to minimum row value."
      }
    },

    errorElement: "span",

    // Message under input.
    errorPlacement: function(error, element) {
      error.insertAfter(element);
    },

    // Red styling for incorrect inputs.
    highlight: function(element) {
      $(element).addClass("badInput");
    },

    // Removes red styling after correct input.
    unhighlight: function(element) {
      $(element).removeClass("badInput");
    },

    // Runs if every input is valid.
    submitHandler: function() {
      var minCol = Number($("#minCol").val());
      var maxCol = Number($("#maxCol").val());
      var minRow = Number($("#minRow").val());
      var maxRow = Number($("#maxRow").val());

      $("#tableArea").html(
        makeTable(minCol, maxCol, minRow, maxRow)
      );

      return false;
    }
  });

  // Rechecks both column inputs when there is a change.
  $("#minCol, #maxCol").on("input", function() {
    if ($("#minCol").val() !== "" && $("#maxCol").val() !== "") {
      $("#minCol").valid();
      $("#maxCol").valid();
    }
  });

  // Rechecks both row inputs when there is a change.
  $("#minRow, #maxRow").on("input", function() {
    if ($("#minRow").val() !== "" && $("#maxRow").val() !== "") {
      $("#minRow").valid();
      $("#maxRow").valid();
    }
  });
});

// Makes/returns multiplication table.
function makeTable(minCol, maxCol, minRow, maxRow) {
  var html = "<div class='tableBox'>";
  html += "<table>";

  html += "<tr>";
  html += "<th></th>";

  for (var col = minCol; col <= maxCol; col++) {
    html += "<th>" + col + "</th>";
  }

  html += "</tr>";

  for (var row = minRow; row <= maxRow; row++) {
    html += "<tr>";
    html += "<th class='rowHeader'>" + row + "</th>";

    for (var col2 = minCol; col2 <= maxCol; col2++) {
      html += "<td>" + (row * col2) + "</td>";
    }

    html += "</tr>";
  }

  html += "</table>";
  html += "</div>";

  return html;
}