const gyBanish = "search(2, 5, [2])";
const label = "label=";
const rand = "is_cost¬source=0¬dest=5¬rand";

"commands":[
    {
        "conditions":{
            "bool":"{{count(2)} + {count(0)}} >= 5"
        },
        "trigger_list":[9, 109],
        "msg":"<size=94%>How many cards would you like to banish from the top of the Main Deck?</size>",
        "options":[
            "label=0\n<size=60%><color=#7A7A7A>(Banish from GY <b><i>ONLY</i></b>)</color></size>¬is_cost¬$gyBanish",
            "$label1¬$rand=1¬$gyBanish",
            "$label2¬$rand=2¬$gyBanish",
            "$label3¬$rand=3¬$gyBanish",
            "$label4¬$rand=4¬$gyBanish",
            "$rand=5"
        ]
    }
]
