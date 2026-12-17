.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1053 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1053 demo

grafico:
	./bin/ara1053 grafico > assets/grafico.svg

serve:
	./bin/ara1053 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1053 grafico > /tmp/ara1053-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1053-grafico-check.svg
	./bin/ara1053 demo > /dev/null
	./bin/ara1053 assess exemplo/itens.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
