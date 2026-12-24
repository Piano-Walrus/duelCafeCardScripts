const gyBanish = "search(2, 5, [2])";
const label = "label=";

"commands":[
    {
        "conditions":{
            "bool":"{{count(2)} + {count(0)}} >= 5"
        },
        "trigger_range":[20,24],
        "msg":"<size=90%>How many cards would you like to banish from the top of the Main Deck before banishing from GY?</size>",
        "options":[
            "label=0\n<size=60%><color=#7A7A7A>(Banish from GY ONLY)</color></size>¬debug¬is_cost¬$gyBanish",
            "$label1¬is_cost¬source=0¬dest=5¬rand=1¬$gyBanish",
            "$label2¬is_cost¬source=0¬dest=5¬rand=2¬$gyBanish",
            "$label3¬is_cost¬source=0¬dest=5¬rand=3¬$gyBanish",
            "$label4¬is_cost¬source=0¬dest=5¬rand=4¬$gyBanish",
            "is_cost¬source=0¬dest=5¬rand=5"
        ]
    }
]
