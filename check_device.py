import torch
import time

print(f"PyTorch version: {torch.__version__}")
print(f"MPS available: {torch.backends.mps.is_available()}")
print(f"CUDA available: {torch.cuda.is_available()}")

device = "cpu"
if torch.backends.mps.is_available():
    device = "mps"
elif torch.cuda.is_available():
    device = "cuda"

print(f"Using device: {device}")

# Simple matrix multiplication test
start = time.time()
x = torch.randn(2000, 2000, device=device)
y = torch.randn(2000, 2000, device=device)
z = torch.matmul(x, y)
print(f"Matrix mult time: {time.time() - start:.4f}s")
