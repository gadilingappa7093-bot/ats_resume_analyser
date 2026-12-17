
// Write your code here
import * as pdfjsLib from "pdfjs-dist/legecy/build/pdf.mjs"

export async function parseResume(fileBuffer) {
    try {
        if(!fileBuffer || fileBuffer.length === 0)  {
            throw new Error("received empty file")
        }
        const uint8Array = new Uint8Array(
            fileBuffer.buffer,
            fileBuffer.byteOffset,
            fileBuffer.byteLength
        )
        const loadTask = pdfjsLib.getDocument({data:uint8Array})
        const pdf = await loadTask.promise
        let extractedText = ""

        for(let pageNum =1 ;pageNum <= pdf.numPages;pageNum++){
            const page = await pdf.getPage(pageNum)
            const content= await page.getTextContent()
            const strings = content.items.map(item => item.str)
            extractedText += strings.join(" ")
        }
        return extractedText 

    }catch(error){
        console.error("error parsing resume:",error)
        throw error
    }
}