"""Копирует профили, сохранённые самим FFBeast Commander, в web/public/templates.
Генератор сайта берёт их за основу и меняет только силы, вибрации и имя модуля."""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "web/public/templates"
LOCAL = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None  # папка effect_profiles Commander

SOURCES = {
    # id: (источник, файл)
    "f15c": ("repo", "DCS_F_15C_Real_Force.json"),
    "fa18": ("repo", "DCS_FA_18C_From_JustFlyIt.json"),
    "f16": ("web", "DCS_F_16C_From_FFBeast.json"),
    "f14a": ("repo", "DCS_F_14A_RealForce_v0.json"),
    "f14b": ("repo", "DCS_F_14B_Apache.json"),
    "f22": ("repo", "DCS_F_22_Apache.json"),
    "f5e": ("repo", "DCS_F_5E_RealForce_v0.json"),
    "a10": ("repo", "DCS_A_10_JFI.json"),
    "su27": ("repo", "DCS_Su_27_From_JustFlyIt.json"),
    "su25": ("repo", "DCS_SU_25_JF1_0.json"),
    "mig29": ("repo", "DCS_MiG_29_From_JustFlyIt.json"),
    "mig15": ("repo", "DCS_MiG_15_boost_assist.json"),
    "sabre": ("local", "DCS_Sabre_JFI.json"),
    "l39": ("repo", "DCS_L_39.json"),
    "mb339": ("repo", "DCS_MB_339.json"),
    "yak52": ("repo", "DCS_YAK_52_MS_1_0_I_40.json"),
    "p51": ("repo", "DCS_P_51New.json"),
    "p47": ("local", "DCS_P_47New.json"),
    "bf109": ("repo", "DCS_Bf_109_New.json"),
    "fw190": ("repo", "DCS_FW190_A8_New.json"),
    "spitfire": ("local", "DCS_Spitfire_New.json"),
    "mosquito": ("local", "DCS_MosquitoNew.json"),
    "mi8": ("repo", "DCS_Mi_8_From_JustFlyIt.json"),
    "mi24": ("repo", "DCS_Mi_24_From_JustFlyIt_v002.json"),
    "ka50": ("repo", "DCS_KA_50_v002.json"),
    "ah64": ("repo", "DCS_AH_64_custom_spring_trimm_collective.json"),
    "uh1h": ("local", "DCS_UH_1H_standart_ffb_collective.json"),
    "oh6a": ("repo", "DCS_OH_6A.json"),
}
DIRS = {"repo": ROOT / "profiles", "web": ROOT / "web/public/profiles", "local": LOCAL}

OUT.mkdir(parents=True, exist_ok=True)
for key, (where, name) in SOURCES.items():
    base = DIRS[where]
    if base is None:
        print("пропуск", key, "(не указана папка Commander)")
        continue
    data = json.loads((base / name).read_text(encoding="utf-8"))
    assert set(data) == {"effects", "metadata"}, name
    (OUT / f"{key}.json").write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
print("готово:", len(list(OUT.glob("*.json"))))
