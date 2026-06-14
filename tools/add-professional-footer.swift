import Foundation
import PDFKit
import AppKit

guard CommandLine.arguments.count >= 3 else {
    fputs("Usage: swift add-professional-footer.swift input.pdf output.pdf\n", stderr)
    exit(1)
}

let inputURL = URL(fileURLWithPath: CommandLine.arguments[1])
let outputURL = URL(fileURLWithPath: CommandLine.arguments[2])

guard let document = PDFDocument(url: inputURL) else {
    fputs("Could not open input PDF.\n", stderr)
    exit(1)
}

let totalPages = document.pageCount
let totalInteriorPages = max(totalPages - 1, 1)
let leftText = CommandLine.arguments.count >= 4
    ? CommandLine.arguments[3]
    : "AI for Revenue Operations | Commercial Edition"
let font = NSFont.systemFont(ofSize: 7.4, weight: .regular)
let textColor = NSColor(calibratedRed: 0.34, green: 0.38, blue: 0.44, alpha: 1.0)
let lineColor = NSColor(calibratedRed: 0.85, green: 0.87, blue: 0.91, alpha: 1.0)

for pageIndex in 0..<totalPages {
    guard pageIndex > 0, let page = document.page(at: pageIndex) else {
        continue
    }

    let box = page.bounds(for: .mediaBox)
    let leftMargin: CGFloat = 42
    let rightMargin: CGFloat = 42
    let footerY: CGFloat = 16
    let ruleY: CGFloat = 34
    let footerHeight: CGFloat = 12

    let line = PDFAnnotation(
        bounds: CGRect(x: leftMargin, y: ruleY, width: box.width - leftMargin - rightMargin, height: 0.5),
        forType: .line,
        withProperties: nil
    )
    line.color = lineColor
    line.border = PDFBorder()
    line.border?.lineWidth = 0.4
    page.addAnnotation(line)

    let left = PDFAnnotation(
        bounds: CGRect(x: leftMargin, y: footerY, width: 320, height: footerHeight),
        forType: .freeText,
        withProperties: nil
    )
    left.contents = leftText
    left.font = font
    left.fontColor = textColor
    left.color = .clear
    left.border = PDFBorder()
    left.border?.lineWidth = 0
    page.addAnnotation(left)

    let pageNumber = pageIndex
    let rightText = "Page \(pageNumber) of \(totalInteriorPages)"
    let right = PDFAnnotation(
        bounds: CGRect(x: box.width - rightMargin - 120, y: footerY, width: 120, height: footerHeight),
        forType: .freeText,
        withProperties: nil
    )
    right.contents = rightText
    right.alignment = .right
    right.font = font
    right.fontColor = textColor
    right.color = .clear
    right.border = PDFBorder()
    right.border?.lineWidth = 0
    page.addAnnotation(right)
}

if !document.write(to: outputURL) {
    fputs("Could not write output PDF.\n", stderr)
    exit(1)
}

print(outputURL.path)
