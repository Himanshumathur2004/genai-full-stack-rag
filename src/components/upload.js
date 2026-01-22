import api from "../api";

export default function Upload() {
    const handleUpload = async e => {
        const form = new FormData();
        form.append("file", e.target.files[0]);
        await api.post("/upload/testuser", form);
        alert("File uploaded successfully!");
    };
    return <input type="file" onChange={handleUpload} />;
}
