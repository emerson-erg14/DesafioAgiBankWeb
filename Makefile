.PHONY: help install test test-smoke test-functional test-content test-responsiveness test-allure lint format clean docker-build docker-run

help:
	@echo "Comandos disponiveis:"
	@echo "  install          - Instalar dependencias"
	@echo "  test             - Executar todos os testes"
	@echo "  test-smoke       - Executar testes de smoke"
	@echo "  test-functional  - Executar testes funcionais"
	@echo "  test-content     - Executar testes de conteudo"
	@echo "  test-responsiveness - Executar testes de responsividade"
	@echo "  test-allure      - Executar testes com relatorio Allure"
	@echo "  lint             - Executar linting"
	@echo "  format           - Formatar codigo"
	@echo "  clean            - Limpar arquivos temporarios"
	@echo "  docker-build     - Construir imagem Docker"
	@echo "  docker-run       - Executar testes no Docker"

install:
	npm install
	npx playwright install --with-deps

test:
	npm run test:test

test-smoke:
	npm run test:smoke

test-functional:
	npm run test:functional

test-content:
	npm run test:content

test-responsiveness:
	npm run test:responsiveness

test-allure:
	npm run test:allure
	npx allure generate ./allure-results --clean
	npx allure open ./allure-report

lint:
	npm run lint

format:
	npm run format

clean:
	rm -rf test-results/
	rm -rf playwright-report/
	rm -rf allure-results/
	rm -rf allure-report/
	rm -rf node_modules/.cache/

docker-build:
	docker build -t agi-blog-tests .

docker-run:
	docker-compose up --build
