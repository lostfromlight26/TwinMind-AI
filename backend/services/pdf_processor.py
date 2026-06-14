# backend/services/pdf_processor.py

pdf_chunks = []


def chunk_text(text, chunk_size=500):
    """
    Split text into smaller chunks.
    """

    chunks = []

    for i in range(0, len(text), chunk_size):
        chunks.append(text[i:i + chunk_size])

    return chunks


def store_pdf_text(text):
    """
    Store PDF chunks in memory.
    """

    global pdf_chunks

    pdf_chunks = chunk_text(text)

    return len(pdf_chunks)


def retrieve_relevant_chunks(question):
    """
    Simple keyword-based retrieval.
    (We'll upgrade this to embeddings later.)
    """

    global pdf_chunks

    question_words = question.lower().split()

    matched_chunks = []

    for chunk in pdf_chunks:

        chunk_lower = chunk.lower()

        for word in question_words:

            if word in chunk_lower:
                matched_chunks.append(chunk)
                break

    return matched_chunks[:3]


def get_total_chunks():
    return len(pdf_chunks)