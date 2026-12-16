import sys, os, re
from datetime import datetime, timedelta
from docx2pdf import convert
from pypdf import PdfReader, PdfWriter

def main():
    if len(sys.argv) < 2:
        print(".docx ファイルを PDF自動作成.bat にドラッグ＆ドロップしてください。")
        input("Enterキーで終了...")
        return

    docx_path = os.path.abspath(sys.argv[1])
    base_dir = os.path.dirname(os.path.abspath(__file__))
    pdf_dir = os.path.join(base_dir, "pdf")
    os.makedirs(pdf_dir, exist_ok=True)

    match = re.search(r"(\d{4}-\d{2}-\d{2})", os.path.basename(docx_path))
    monday_str = match.group(1) if match else input("月曜日の日付(YYYY-MM-DD): ").strip()
    monday_date = datetime.strptime(monday_str, "%Y-%m-%d")

    temp_pdf = os.path.join(base_dir, "_temp_all.pdf")
    print("WordをPDFに変換中...")
    convert(docx_path, temp_pdf)

    reader = PdfReader(temp_pdf)
    for page_idx in range(min(len(reader.pages), 10)):
        day_offset = page_idx // 2
        is_answer = (page_idx % 2 == 1)
        target_date = (monday_date + timedelta(days=day_offset)).strftime("%Y-%m-%d")
        out_filename = f"{target_date}{'_ans.pdf' if is_answer else '.pdf'}"
        writer = PdfWriter()
        writer.add_page(reader.pages[page_idx])
        with open(os.path.join(pdf_dir, out_filename), "wb") as f:
            writer.write(f)
        print(f"作成完了: pdf/{out_filename}")

    if os.path.exists(temp_pdf):
        os.remove(temp_pdf)
    print("\n完了しました！")

if __name__ == "__main__":
    main()