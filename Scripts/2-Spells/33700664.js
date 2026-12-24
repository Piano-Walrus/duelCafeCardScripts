const gyBanish = "search(2, 5, [2])";

"commands":[
    {
        "conditions":{
            "bool":"{{count(2)} + {count(0)}} >= 5"
        },
        "trigger_range":[20,24],
        "msg":"How many cards would you like to banish from the top of the Main Deck before banishing from GY?",
        "options":[
            "label=0\n<size=75%><color=#888888>(Banish from GY ONLY)</color></size>¬debug¬is_cost¬$gyBanish",
            "is_cost¬source=0¬dest=5¬rand=1¬$gyBanish",
            "is_cost¬source=0¬dest=5¬rand=2¬$gyBanish",
            "is_cost¬source=0¬dest=5¬rand=3¬$gyBanish",
            "is_cost¬source=0¬dest=5¬rand=4¬$gyBanish",
            "is_cost¬source=0¬dest=5¬rand=5"
        ]
    }
]
