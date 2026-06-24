const runsChart =
document.getElementById("runsChart");

new Chart(runsChart,{

    type:"bar",

    data:{

        labels:[
            "Virat",
            "ABD",
            "Gayle",
            "Maxwell"
        ],

        datasets:[{

            label:"Runs",

            data:[
                8500,
                4500,
                3400,
                1800
            ]

        }]
    }
});

const contributionChart =
document.getElementById("contributionChart");

new Chart(contributionChart,{

    type:"doughnut",

    data:{

        labels:[
            "Virat",
            "ABD",
            "Gayle",
            "Others"
        ],

        datasets:[{

            data:[
                8500,
                4500,
                3400,
                5000
            ]

        }]
    }
});