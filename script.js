import pygame
import math
import random
import sys

pygame.init()

W, H = 800, 800
screen = pygame.display.set_mode((W, H))
pygame.display.set_caption("heart")
clock = pygame.time.Clock()
font = pygame.font.SysFont("Consolas", 13)

TEXT = "LOVE YOU"
PINK = (225, 77, 109)
BG = (5, 5, 5)

def heart_points():
    points = []
    cx, cy = W // 2, H // 2
    scale = min(W, H) / 45

    for i in range(180):
        t = (i / 180) * math.pi * 2
        x = 16 * math.pow(math.sin(t), 3)
        y = -(13 * math.cos(t) - 5 * math.cos(2*t) - 2 * math.cos(3*t) - math.cos(4*t))
        points.append({
            "x": cx + x * scale,
            "y": cy + y * scale,
            "alpha": 0,
            "target": random.uniform(180, 225),
            "delay": random.uniform(0, 6000),
        })

        for s in [0.2, 0.4, 0.6, 0.8]:
            for i in range(80):
                t = (i / 80) * math.pi * 2
                x = 16 * math.pow(math.sin(t), 3)
                y = -(13 * math.cos(t) - 5 * math.cos(2*t) - 2 * math.cos(3*t) - math.cos(4*t))
                points.append({
                    "x": cx + x * scale * s,
                    "y": cy + y * scale * s,
                    "alpha": 0,
                    "target": random.uniform(80, 180),
                    "delay": random.uniform(0, 8000),
                })

    return points


points = heart_points()